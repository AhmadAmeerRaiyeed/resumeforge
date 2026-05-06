var __typeError = (msg) => {
  throw TypeError(msg);
};
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);
var _client, _currentQuery, _currentQueryInitialState, _currentResult, _currentResultState, _currentResultOptions, _currentThenable, _selectError, _selectFn, _selectResult, _lastQueryWithDefinedData, _staleTimeoutId, _refetchIntervalId, _currentRefetchInterval, _trackedProps, _QueryObserver_instances, executeFetch_fn, updateStaleTimeout_fn, computeRefetchInterval_fn, updateRefetchInterval_fn, updateTimers_fn, clearStaleTimeout_fn, clearRefetchInterval_fn, updateQuery_fn, notify_fn, _a;
import { P as ProtocolError, T as TimeoutWaitingForResponseErrorCode, w as utf8ToBytes, E as ExternalError, x as MissingRootKeyErrorCode, C as Certificate, y as lookupResultToBuffer, R as RequestStatusResponseStatus, U as UnknownError, z as RequestStatusDoneNoReplyErrorCode, A as RejectError, B as CertifiedRejectErrorCode, D as UNREACHABLE_ERROR, I as InputError, G as InvalidReadStateRequestErrorCode, H as ReadRequestType, J as Principal, K as IDL, N as MissingCanisterIdErrorCode, O as HttpAgent, Q as encode, V as QueryResponseStatus, W as UncertifiedRejectErrorCode, X as isV3ResponseBody, Y as isV2ResponseBody, Z as UncertifiedRejectUpdateErrorCode, _ as UnexpectedErrorCode, $ as decode, g as Subscribable, a0 as pendingThenable, a1 as resolveEnabled, s as shallowEqualObjects, a2 as resolveStaleTime, k as noop, a3 as environmentManager, a4 as isValidTimeout, a5 as timeUntilStale, a6 as timeoutManager, a7 as focusManager, a8 as fetchState, a9 as replaceData, n as notifyManager, r as reactExports, l as shouldThrowError, f as useQueryClient, p as useInternetIdentity, aa as createActorWithConfig, ab as Record, ac as Opt, ad as Vec, ae as Variant, af as Service, ag as Func, ah as Nat, ai as Text, aj as Nat8, ak as Bool, al as Int, am as Principal$1, an as Null } from "./index-DS7juaKh.js";
const FIVE_MINUTES_IN_MSEC = 5 * 60 * 1e3;
function defaultStrategy() {
  return chain(conditionalDelay(once(), 1e3), backoff(1e3, 1.2), timeout(FIVE_MINUTES_IN_MSEC));
}
function once() {
  let first = true;
  return async () => {
    if (first) {
      first = false;
      return true;
    }
    return false;
  };
}
function conditionalDelay(condition, timeInMsec) {
  return async (canisterId, requestId, status) => {
    if (await condition(canisterId, requestId, status)) {
      return new Promise((resolve) => setTimeout(resolve, timeInMsec));
    }
  };
}
function timeout(timeInMsec) {
  const end = Date.now() + timeInMsec;
  return async (_canisterId, requestId, status) => {
    if (Date.now() > end) {
      throw ProtocolError.fromCode(new TimeoutWaitingForResponseErrorCode(`Request timed out after ${timeInMsec} msec`, requestId, status));
    }
  };
}
function backoff(startingThrottleInMsec, backoffFactor) {
  let currentThrottling = startingThrottleInMsec;
  return () => new Promise((resolve) => setTimeout(() => {
    currentThrottling *= backoffFactor;
    resolve();
  }, currentThrottling));
}
function chain(...strategies) {
  return async (canisterId, requestId, status) => {
    for (const a of strategies) {
      await a(canisterId, requestId, status);
    }
  };
}
const DEFAULT_POLLING_OPTIONS = {
  preSignReadStateRequest: false
};
function hasProperty(value, property) {
  return Object.prototype.hasOwnProperty.call(value, property);
}
function isObjectWithProperty(value, property) {
  return value !== null && typeof value === "object" && hasProperty(value, property);
}
function hasFunction(value, property) {
  return hasProperty(value, property) && typeof value[property] === "function";
}
function isSignedReadStateRequestWithExpiry(value) {
  return isObjectWithProperty(value, "body") && isObjectWithProperty(value.body, "content") && value.body.content.request_type === ReadRequestType.ReadState && isObjectWithProperty(value.body.content, "ingress_expiry") && typeof value.body.content.ingress_expiry === "object" && value.body.content.ingress_expiry !== null && hasFunction(value.body.content.ingress_expiry, "toHash");
}
async function pollForResponse(agent, canisterId, requestId, options = {}) {
  const path = [utf8ToBytes("request_status"), requestId];
  let state;
  let currentRequest;
  const preSignReadStateRequest = options.preSignReadStateRequest ?? false;
  if (preSignReadStateRequest) {
    currentRequest = await constructRequest({
      paths: [path],
      agent,
      pollingOptions: options
    });
    state = await agent.readState(canisterId, { paths: [path] }, void 0, currentRequest);
  } else {
    state = await agent.readState(canisterId, { paths: [path] });
  }
  if (agent.rootKey == null) {
    throw ExternalError.fromCode(new MissingRootKeyErrorCode());
  }
  const cert = await Certificate.create({
    certificate: state.certificate,
    rootKey: agent.rootKey,
    canisterId,
    blsVerify: options.blsVerify,
    agent
  });
  const maybeBuf = lookupResultToBuffer(cert.lookup_path([...path, utf8ToBytes("status")]));
  let status;
  if (typeof maybeBuf === "undefined") {
    status = RequestStatusResponseStatus.Unknown;
  } else {
    status = new TextDecoder().decode(maybeBuf);
  }
  switch (status) {
    case RequestStatusResponseStatus.Replied: {
      return {
        reply: lookupResultToBuffer(cert.lookup_path([...path, "reply"])),
        certificate: cert
      };
    }
    case RequestStatusResponseStatus.Received:
    case RequestStatusResponseStatus.Unknown:
    case RequestStatusResponseStatus.Processing: {
      const strategy = options.strategy ?? defaultStrategy();
      await strategy(canisterId, requestId, status);
      return pollForResponse(agent, canisterId, requestId, {
        ...options,
        // Pass over either the strategy already provided or the new one created above
        strategy,
        request: currentRequest
      });
    }
    case RequestStatusResponseStatus.Rejected: {
      const rejectCode = new Uint8Array(lookupResultToBuffer(cert.lookup_path([...path, "reject_code"])))[0];
      const rejectMessage = new TextDecoder().decode(lookupResultToBuffer(cert.lookup_path([...path, "reject_message"])));
      const errorCodeBuf = lookupResultToBuffer(cert.lookup_path([...path, "error_code"]));
      const errorCode = errorCodeBuf ? new TextDecoder().decode(errorCodeBuf) : void 0;
      throw RejectError.fromCode(new CertifiedRejectErrorCode(requestId, rejectCode, rejectMessage, errorCode));
    }
    case RequestStatusResponseStatus.Done:
      throw UnknownError.fromCode(new RequestStatusDoneNoReplyErrorCode(requestId));
  }
  throw UNREACHABLE_ERROR;
}
async function constructRequest(options) {
  var _a2;
  const { paths, agent, pollingOptions } = options;
  if (pollingOptions.request && isSignedReadStateRequestWithExpiry(pollingOptions.request)) {
    return pollingOptions.request;
  }
  const request = await ((_a2 = agent.createReadStateRequest) == null ? void 0 : _a2.call(agent, {
    paths
  }, void 0));
  if (!isSignedReadStateRequestWithExpiry(request)) {
    throw InputError.fromCode(new InvalidReadStateRequestErrorCode(request));
  }
  return request;
}
const metadataSymbol = Symbol.for("ic-agent-metadata");
class Actor {
  /**
   * Get the Agent class this Actor would call, or undefined if the Actor would use
   * the default agent (global.ic.agent).
   * @param actor The actor to get the agent of.
   */
  static agentOf(actor) {
    return actor[metadataSymbol].config.agent;
  }
  /**
   * Get the interface of an actor, in the form of an instance of a Service.
   * @param actor The actor to get the interface of.
   */
  static interfaceOf(actor) {
    return actor[metadataSymbol].service;
  }
  static canisterIdOf(actor) {
    return Principal.from(actor[metadataSymbol].config.canisterId);
  }
  static createActorClass(interfaceFactory, options) {
    const service = interfaceFactory({ IDL });
    class CanisterActor extends Actor {
      constructor(config) {
        if (!config.canisterId) {
          throw InputError.fromCode(new MissingCanisterIdErrorCode(config.canisterId));
        }
        const canisterId = typeof config.canisterId === "string" ? Principal.fromText(config.canisterId) : config.canisterId;
        super({
          config: {
            ...DEFAULT_ACTOR_CONFIG,
            ...config,
            canisterId
          },
          service
        });
        for (const [methodName, func] of service._fields) {
          if (options == null ? void 0 : options.httpDetails) {
            func.annotations.push(ACTOR_METHOD_WITH_HTTP_DETAILS);
          }
          if (options == null ? void 0 : options.certificate) {
            func.annotations.push(ACTOR_METHOD_WITH_CERTIFICATE);
          }
          this[methodName] = _createActorMethod(this, methodName, func, config.blsVerify);
        }
      }
    }
    return CanisterActor;
  }
  /**
   * Creates an actor with the given interface factory and configuration.
   *
   * The [`@icp-sdk/bindgen`](https://js.icp.build/bindgen/) package can be used to generate the interface factory for your canister.
   * @param interfaceFactory - the interface factory for the actor, typically generated by the [`@icp-sdk/bindgen`](https://js.icp.build/bindgen/) package
   * @param configuration - the configuration for the actor
   * @returns an actor with the given interface factory and configuration
   * @example
   * Using the interface factory generated by the [`@icp-sdk/bindgen`](https://js.icp.build/bindgen/) package:
   * ```ts
   * import { Actor, HttpAgent } from '@icp-sdk/core/agent';
   * import { Principal } from '@icp-sdk/core/principal';
   * import { idlFactory } from './api/declarations/hello-world.did';
   *
   * const canisterId = Principal.fromText('rrkah-fqaaa-aaaaa-aaaaq-cai');
   *
   * const agent = await HttpAgent.create({
   *   host: 'https://icp-api.io',
   * });
   *
   * const actor = Actor.createActor(idlFactory, {
   *   agent,
   *   canisterId,
   * });
   *
   * const response = await actor.greet('world');
   * console.log(response);
   * ```
   * @example
   * Using the `createActor` wrapper function generated by the [`@icp-sdk/bindgen`](https://js.icp.build/bindgen/) package:
   * ```ts
   * import { HttpAgent } from '@icp-sdk/core/agent';
   * import { Principal } from '@icp-sdk/core/principal';
   * import { createActor } from './api/hello-world';
   *
   * const canisterId = Principal.fromText('rrkah-fqaaa-aaaaa-aaaaq-cai');
   *
   * const agent = await HttpAgent.create({
   *   host: 'https://icp-api.io',
   * });
   *
   * const actor = createActor(canisterId, {
   *   agent,
   * });
   *
   * const response = await actor.greet('world');
   * console.log(response);
   * ```
   */
  static createActor(interfaceFactory, configuration) {
    if (!configuration.canisterId) {
      throw InputError.fromCode(new MissingCanisterIdErrorCode(configuration.canisterId));
    }
    return new (this.createActorClass(interfaceFactory))(configuration);
  }
  /**
   * Returns an actor with methods that return the http response details along with the result
   * @param interfaceFactory - the interface factory for the actor
   * @param configuration - the configuration for the actor
   * @deprecated - use createActor with actorClassOptions instead
   */
  static createActorWithHttpDetails(interfaceFactory, configuration) {
    return new (this.createActorClass(interfaceFactory, { httpDetails: true }))(configuration);
  }
  /**
   * Returns an actor with methods that return the http response details along with the result
   * @param interfaceFactory - the interface factory for the actor
   * @param configuration - the configuration for the actor
   * @param actorClassOptions - options for the actor class extended details to return with the result
   */
  static createActorWithExtendedDetails(interfaceFactory, configuration, actorClassOptions = {
    httpDetails: true,
    certificate: true
  }) {
    return new (this.createActorClass(interfaceFactory, actorClassOptions))(configuration);
  }
  constructor(metadata) {
    this[metadataSymbol] = Object.freeze(metadata);
  }
}
function decodeReturnValue(types, msg) {
  const returnValues = decode(types, msg);
  switch (returnValues.length) {
    case 0:
      return void 0;
    case 1:
      return returnValues[0];
    default:
      return returnValues;
  }
}
const DEFAULT_ACTOR_CONFIG = {
  pollingOptions: DEFAULT_POLLING_OPTIONS
};
const ACTOR_METHOD_WITH_HTTP_DETAILS = "http-details";
const ACTOR_METHOD_WITH_CERTIFICATE = "certificate";
function _createActorMethod(actor, methodName, func, blsVerify) {
  let caller;
  if (func.annotations.includes("query") || func.annotations.includes("composite_query")) {
    caller = async (options, ...args) => {
      var _a2, _b;
      options = {
        ...options,
        ...(_b = (_a2 = actor[metadataSymbol].config).queryTransform) == null ? void 0 : _b.call(_a2, methodName, args, {
          ...actor[metadataSymbol].config,
          ...options
        })
      };
      const agent = options.agent || actor[metadataSymbol].config.agent || new HttpAgent();
      const cid = Principal.from(options.canisterId || actor[metadataSymbol].config.canisterId);
      const arg = encode(func.argTypes, args);
      const result = await agent.query(cid, {
        methodName,
        arg,
        effectiveCanisterId: options.effectiveCanisterId
      });
      const httpDetails = {
        ...result.httpDetails,
        requestDetails: result.requestDetails
      };
      switch (result.status) {
        case QueryResponseStatus.Rejected: {
          const uncertifiedRejectErrorCode = new UncertifiedRejectErrorCode(result.requestId, result.reject_code, result.reject_message, result.error_code, result.signatures);
          uncertifiedRejectErrorCode.callContext = {
            canisterId: cid,
            methodName,
            httpDetails
          };
          throw RejectError.fromCode(uncertifiedRejectErrorCode);
        }
        case QueryResponseStatus.Replied:
          return func.annotations.includes(ACTOR_METHOD_WITH_HTTP_DETAILS) ? {
            httpDetails,
            result: decodeReturnValue(func.retTypes, result.reply.arg)
          } : decodeReturnValue(func.retTypes, result.reply.arg);
      }
    };
  } else {
    caller = async (options, ...args) => {
      var _a2, _b;
      options = {
        ...options,
        ...(_b = (_a2 = actor[metadataSymbol].config).callTransform) == null ? void 0 : _b.call(_a2, methodName, args, {
          ...actor[metadataSymbol].config,
          ...options
        })
      };
      const agent = options.agent || actor[metadataSymbol].config.agent || HttpAgent.createSync();
      const { canisterId, effectiveCanisterId, pollingOptions } = {
        ...DEFAULT_ACTOR_CONFIG,
        ...actor[metadataSymbol].config,
        ...options
      };
      const cid = Principal.from(canisterId);
      const ecid = effectiveCanisterId !== void 0 ? Principal.from(effectiveCanisterId) : cid;
      const arg = encode(func.argTypes, args);
      const { requestId, response, requestDetails } = await agent.call(cid, {
        methodName,
        arg,
        effectiveCanisterId: ecid,
        nonce: options.nonce
      });
      let reply;
      let certificate;
      if (isV3ResponseBody(response.body)) {
        if (agent.rootKey == null) {
          throw ExternalError.fromCode(new MissingRootKeyErrorCode());
        }
        const cert = response.body.certificate;
        certificate = await Certificate.create({
          certificate: cert,
          rootKey: agent.rootKey,
          canisterId: ecid,
          blsVerify,
          agent
        });
        const path = [utf8ToBytes("request_status"), requestId];
        const status = new TextDecoder().decode(lookupResultToBuffer(certificate.lookup_path([...path, "status"])));
        switch (status) {
          case "replied":
            reply = lookupResultToBuffer(certificate.lookup_path([...path, "reply"]));
            break;
          case "rejected": {
            const rejectCode = new Uint8Array(lookupResultToBuffer(certificate.lookup_path([...path, "reject_code"])))[0];
            const rejectMessage = new TextDecoder().decode(lookupResultToBuffer(certificate.lookup_path([...path, "reject_message"])));
            const error_code_buf = lookupResultToBuffer(certificate.lookup_path([...path, "error_code"]));
            const error_code = error_code_buf ? new TextDecoder().decode(error_code_buf) : void 0;
            const certifiedRejectErrorCode = new CertifiedRejectErrorCode(requestId, rejectCode, rejectMessage, error_code);
            certifiedRejectErrorCode.callContext = {
              canisterId: cid,
              methodName,
              httpDetails: response
            };
            throw RejectError.fromCode(certifiedRejectErrorCode);
          }
        }
      } else if (isV2ResponseBody(response.body)) {
        const { reject_code, reject_message, error_code } = response.body;
        const errorCode = new UncertifiedRejectUpdateErrorCode(requestId, reject_code, reject_message, error_code);
        errorCode.callContext = {
          canisterId: cid,
          methodName,
          httpDetails: response
        };
        throw RejectError.fromCode(errorCode);
      }
      if (response.status === 202) {
        const pollOptions = {
          ...pollingOptions,
          blsVerify
        };
        const response2 = await pollForResponse(agent, ecid, requestId, pollOptions);
        certificate = response2.certificate;
        reply = response2.reply;
      }
      const shouldIncludeHttpDetails = func.annotations.includes(ACTOR_METHOD_WITH_HTTP_DETAILS);
      const shouldIncludeCertificate = func.annotations.includes(ACTOR_METHOD_WITH_CERTIFICATE);
      const httpDetails = { ...response, requestDetails };
      if (reply !== void 0) {
        if (shouldIncludeHttpDetails && shouldIncludeCertificate) {
          return {
            httpDetails,
            certificate,
            result: decodeReturnValue(func.retTypes, reply)
          };
        } else if (shouldIncludeCertificate) {
          return {
            certificate,
            result: decodeReturnValue(func.retTypes, reply)
          };
        } else if (shouldIncludeHttpDetails) {
          return {
            httpDetails,
            result: decodeReturnValue(func.retTypes, reply)
          };
        }
        return decodeReturnValue(func.retTypes, reply);
      } else {
        const errorCode = new UnexpectedErrorCode(`Call was returned undefined. We cannot determine if the call was successful or not. Return types: [${func.retTypes.map((t) => t.display()).join(",")}].`);
        errorCode.callContext = {
          canisterId: cid,
          methodName,
          httpDetails
        };
        throw UnknownError.fromCode(errorCode);
      }
    };
  }
  const handler = (...args) => caller({}, ...args);
  handler.withOptions = (options) => (...args) => caller(options, ...args);
  return handler;
}
var QueryObserver = (_a = class extends Subscribable {
  constructor(client, options) {
    super();
    __privateAdd(this, _QueryObserver_instances);
    __privateAdd(this, _client);
    __privateAdd(this, _currentQuery);
    __privateAdd(this, _currentQueryInitialState);
    __privateAdd(this, _currentResult);
    __privateAdd(this, _currentResultState);
    __privateAdd(this, _currentResultOptions);
    __privateAdd(this, _currentThenable);
    __privateAdd(this, _selectError);
    __privateAdd(this, _selectFn);
    __privateAdd(this, _selectResult);
    // This property keeps track of the last query with defined data.
    // It will be used to pass the previous data and query to the placeholder function between renders.
    __privateAdd(this, _lastQueryWithDefinedData);
    __privateAdd(this, _staleTimeoutId);
    __privateAdd(this, _refetchIntervalId);
    __privateAdd(this, _currentRefetchInterval);
    __privateAdd(this, _trackedProps, /* @__PURE__ */ new Set());
    this.options = options;
    __privateSet(this, _client, client);
    __privateSet(this, _selectError, null);
    __privateSet(this, _currentThenable, pendingThenable());
    this.bindMethods();
    this.setOptions(options);
  }
  bindMethods() {
    this.refetch = this.refetch.bind(this);
  }
  onSubscribe() {
    if (this.listeners.size === 1) {
      __privateGet(this, _currentQuery).addObserver(this);
      if (shouldFetchOnMount(__privateGet(this, _currentQuery), this.options)) {
        __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this);
      } else {
        this.updateResult();
      }
      __privateMethod(this, _QueryObserver_instances, updateTimers_fn).call(this);
    }
  }
  onUnsubscribe() {
    if (!this.hasListeners()) {
      this.destroy();
    }
  }
  shouldFetchOnReconnect() {
    return shouldFetchOn(
      __privateGet(this, _currentQuery),
      this.options,
      this.options.refetchOnReconnect
    );
  }
  shouldFetchOnWindowFocus() {
    return shouldFetchOn(
      __privateGet(this, _currentQuery),
      this.options,
      this.options.refetchOnWindowFocus
    );
  }
  destroy() {
    this.listeners = /* @__PURE__ */ new Set();
    __privateMethod(this, _QueryObserver_instances, clearStaleTimeout_fn).call(this);
    __privateMethod(this, _QueryObserver_instances, clearRefetchInterval_fn).call(this);
    __privateGet(this, _currentQuery).removeObserver(this);
  }
  setOptions(options) {
    const prevOptions = this.options;
    const prevQuery = __privateGet(this, _currentQuery);
    this.options = __privateGet(this, _client).defaultQueryOptions(options);
    if (this.options.enabled !== void 0 && typeof this.options.enabled !== "boolean" && typeof this.options.enabled !== "function" && typeof resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) !== "boolean") {
      throw new Error(
        "Expected enabled to be a boolean or a callback that returns a boolean"
      );
    }
    __privateMethod(this, _QueryObserver_instances, updateQuery_fn).call(this);
    __privateGet(this, _currentQuery).setOptions(this.options);
    if (prevOptions._defaulted && !shallowEqualObjects(this.options, prevOptions)) {
      __privateGet(this, _client).getQueryCache().notify({
        type: "observerOptionsUpdated",
        query: __privateGet(this, _currentQuery),
        observer: this
      });
    }
    const mounted = this.hasListeners();
    if (mounted && shouldFetchOptionally(
      __privateGet(this, _currentQuery),
      prevQuery,
      this.options,
      prevOptions
    )) {
      __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this);
    }
    this.updateResult();
    if (mounted && (__privateGet(this, _currentQuery) !== prevQuery || resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) !== resolveEnabled(prevOptions.enabled, __privateGet(this, _currentQuery)) || resolveStaleTime(this.options.staleTime, __privateGet(this, _currentQuery)) !== resolveStaleTime(prevOptions.staleTime, __privateGet(this, _currentQuery)))) {
      __privateMethod(this, _QueryObserver_instances, updateStaleTimeout_fn).call(this);
    }
    const nextRefetchInterval = __privateMethod(this, _QueryObserver_instances, computeRefetchInterval_fn).call(this);
    if (mounted && (__privateGet(this, _currentQuery) !== prevQuery || resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) !== resolveEnabled(prevOptions.enabled, __privateGet(this, _currentQuery)) || nextRefetchInterval !== __privateGet(this, _currentRefetchInterval))) {
      __privateMethod(this, _QueryObserver_instances, updateRefetchInterval_fn).call(this, nextRefetchInterval);
    }
  }
  getOptimisticResult(options) {
    const query = __privateGet(this, _client).getQueryCache().build(__privateGet(this, _client), options);
    const result = this.createResult(query, options);
    if (shouldAssignObserverCurrentProperties(this, result)) {
      __privateSet(this, _currentResult, result);
      __privateSet(this, _currentResultOptions, this.options);
      __privateSet(this, _currentResultState, __privateGet(this, _currentQuery).state);
    }
    return result;
  }
  getCurrentResult() {
    return __privateGet(this, _currentResult);
  }
  trackResult(result, onPropTracked) {
    return new Proxy(result, {
      get: (target, key) => {
        this.trackProp(key);
        onPropTracked == null ? void 0 : onPropTracked(key);
        if (key === "promise") {
          this.trackProp("data");
          if (!this.options.experimental_prefetchInRender && __privateGet(this, _currentThenable).status === "pending") {
            __privateGet(this, _currentThenable).reject(
              new Error(
                "experimental_prefetchInRender feature flag is not enabled"
              )
            );
          }
        }
        return Reflect.get(target, key);
      }
    });
  }
  trackProp(key) {
    __privateGet(this, _trackedProps).add(key);
  }
  getCurrentQuery() {
    return __privateGet(this, _currentQuery);
  }
  refetch({ ...options } = {}) {
    return this.fetch({
      ...options
    });
  }
  fetchOptimistic(options) {
    const defaultedOptions = __privateGet(this, _client).defaultQueryOptions(options);
    const query = __privateGet(this, _client).getQueryCache().build(__privateGet(this, _client), defaultedOptions);
    return query.fetch().then(() => this.createResult(query, defaultedOptions));
  }
  fetch(fetchOptions) {
    return __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this, {
      ...fetchOptions,
      cancelRefetch: fetchOptions.cancelRefetch ?? true
    }).then(() => {
      this.updateResult();
      return __privateGet(this, _currentResult);
    });
  }
  createResult(query, options) {
    var _a2;
    const prevQuery = __privateGet(this, _currentQuery);
    const prevOptions = this.options;
    const prevResult = __privateGet(this, _currentResult);
    const prevResultState = __privateGet(this, _currentResultState);
    const prevResultOptions = __privateGet(this, _currentResultOptions);
    const queryChange = query !== prevQuery;
    const queryInitialState = queryChange ? query.state : __privateGet(this, _currentQueryInitialState);
    const { state } = query;
    let newState = { ...state };
    let isPlaceholderData = false;
    let data;
    if (options._optimisticResults) {
      const mounted = this.hasListeners();
      const fetchOnMount = !mounted && shouldFetchOnMount(query, options);
      const fetchOptionally = mounted && shouldFetchOptionally(query, prevQuery, options, prevOptions);
      if (fetchOnMount || fetchOptionally) {
        newState = {
          ...newState,
          ...fetchState(state.data, query.options)
        };
      }
      if (options._optimisticResults === "isRestoring") {
        newState.fetchStatus = "idle";
      }
    }
    let { error, errorUpdatedAt, status } = newState;
    data = newState.data;
    let skipSelect = false;
    if (options.placeholderData !== void 0 && data === void 0 && status === "pending") {
      let placeholderData;
      if ((prevResult == null ? void 0 : prevResult.isPlaceholderData) && options.placeholderData === (prevResultOptions == null ? void 0 : prevResultOptions.placeholderData)) {
        placeholderData = prevResult.data;
        skipSelect = true;
      } else {
        placeholderData = typeof options.placeholderData === "function" ? options.placeholderData(
          (_a2 = __privateGet(this, _lastQueryWithDefinedData)) == null ? void 0 : _a2.state.data,
          __privateGet(this, _lastQueryWithDefinedData)
        ) : options.placeholderData;
      }
      if (placeholderData !== void 0) {
        status = "success";
        data = replaceData(
          prevResult == null ? void 0 : prevResult.data,
          placeholderData,
          options
        );
        isPlaceholderData = true;
      }
    }
    if (options.select && data !== void 0 && !skipSelect) {
      if (prevResult && data === (prevResultState == null ? void 0 : prevResultState.data) && options.select === __privateGet(this, _selectFn)) {
        data = __privateGet(this, _selectResult);
      } else {
        try {
          __privateSet(this, _selectFn, options.select);
          data = options.select(data);
          data = replaceData(prevResult == null ? void 0 : prevResult.data, data, options);
          __privateSet(this, _selectResult, data);
          __privateSet(this, _selectError, null);
        } catch (selectError) {
          __privateSet(this, _selectError, selectError);
        }
      }
    }
    if (__privateGet(this, _selectError)) {
      error = __privateGet(this, _selectError);
      data = __privateGet(this, _selectResult);
      errorUpdatedAt = Date.now();
      status = "error";
    }
    const isFetching = newState.fetchStatus === "fetching";
    const isPending = status === "pending";
    const isError = status === "error";
    const isLoading = isPending && isFetching;
    const hasData = data !== void 0;
    const result = {
      status,
      fetchStatus: newState.fetchStatus,
      isPending,
      isSuccess: status === "success",
      isError,
      isInitialLoading: isLoading,
      isLoading,
      data,
      dataUpdatedAt: newState.dataUpdatedAt,
      error,
      errorUpdatedAt,
      failureCount: newState.fetchFailureCount,
      failureReason: newState.fetchFailureReason,
      errorUpdateCount: newState.errorUpdateCount,
      isFetched: query.isFetched(),
      isFetchedAfterMount: newState.dataUpdateCount > queryInitialState.dataUpdateCount || newState.errorUpdateCount > queryInitialState.errorUpdateCount,
      isFetching,
      isRefetching: isFetching && !isPending,
      isLoadingError: isError && !hasData,
      isPaused: newState.fetchStatus === "paused",
      isPlaceholderData,
      isRefetchError: isError && hasData,
      isStale: isStale(query, options),
      refetch: this.refetch,
      promise: __privateGet(this, _currentThenable),
      isEnabled: resolveEnabled(options.enabled, query) !== false
    };
    const nextResult = result;
    if (this.options.experimental_prefetchInRender) {
      const hasResultData = nextResult.data !== void 0;
      const isErrorWithoutData = nextResult.status === "error" && !hasResultData;
      const finalizeThenableIfPossible = (thenable) => {
        if (isErrorWithoutData) {
          thenable.reject(nextResult.error);
        } else if (hasResultData) {
          thenable.resolve(nextResult.data);
        }
      };
      const recreateThenable = () => {
        const pending = __privateSet(this, _currentThenable, nextResult.promise = pendingThenable());
        finalizeThenableIfPossible(pending);
      };
      const prevThenable = __privateGet(this, _currentThenable);
      switch (prevThenable.status) {
        case "pending":
          if (query.queryHash === prevQuery.queryHash) {
            finalizeThenableIfPossible(prevThenable);
          }
          break;
        case "fulfilled":
          if (isErrorWithoutData || nextResult.data !== prevThenable.value) {
            recreateThenable();
          }
          break;
        case "rejected":
          if (!isErrorWithoutData || nextResult.error !== prevThenable.reason) {
            recreateThenable();
          }
          break;
      }
    }
    return nextResult;
  }
  updateResult() {
    const prevResult = __privateGet(this, _currentResult);
    const nextResult = this.createResult(__privateGet(this, _currentQuery), this.options);
    __privateSet(this, _currentResultState, __privateGet(this, _currentQuery).state);
    __privateSet(this, _currentResultOptions, this.options);
    if (__privateGet(this, _currentResultState).data !== void 0) {
      __privateSet(this, _lastQueryWithDefinedData, __privateGet(this, _currentQuery));
    }
    if (shallowEqualObjects(nextResult, prevResult)) {
      return;
    }
    __privateSet(this, _currentResult, nextResult);
    const shouldNotifyListeners = () => {
      if (!prevResult) {
        return true;
      }
      const { notifyOnChangeProps } = this.options;
      const notifyOnChangePropsValue = typeof notifyOnChangeProps === "function" ? notifyOnChangeProps() : notifyOnChangeProps;
      if (notifyOnChangePropsValue === "all" || !notifyOnChangePropsValue && !__privateGet(this, _trackedProps).size) {
        return true;
      }
      const includedProps = new Set(
        notifyOnChangePropsValue ?? __privateGet(this, _trackedProps)
      );
      if (this.options.throwOnError) {
        includedProps.add("error");
      }
      return Object.keys(__privateGet(this, _currentResult)).some((key) => {
        const typedKey = key;
        const changed = __privateGet(this, _currentResult)[typedKey] !== prevResult[typedKey];
        return changed && includedProps.has(typedKey);
      });
    };
    __privateMethod(this, _QueryObserver_instances, notify_fn).call(this, { listeners: shouldNotifyListeners() });
  }
  onQueryUpdate() {
    this.updateResult();
    if (this.hasListeners()) {
      __privateMethod(this, _QueryObserver_instances, updateTimers_fn).call(this);
    }
  }
}, _client = new WeakMap(), _currentQuery = new WeakMap(), _currentQueryInitialState = new WeakMap(), _currentResult = new WeakMap(), _currentResultState = new WeakMap(), _currentResultOptions = new WeakMap(), _currentThenable = new WeakMap(), _selectError = new WeakMap(), _selectFn = new WeakMap(), _selectResult = new WeakMap(), _lastQueryWithDefinedData = new WeakMap(), _staleTimeoutId = new WeakMap(), _refetchIntervalId = new WeakMap(), _currentRefetchInterval = new WeakMap(), _trackedProps = new WeakMap(), _QueryObserver_instances = new WeakSet(), executeFetch_fn = function(fetchOptions) {
  __privateMethod(this, _QueryObserver_instances, updateQuery_fn).call(this);
  let promise = __privateGet(this, _currentQuery).fetch(
    this.options,
    fetchOptions
  );
  if (!(fetchOptions == null ? void 0 : fetchOptions.throwOnError)) {
    promise = promise.catch(noop);
  }
  return promise;
}, updateStaleTimeout_fn = function() {
  __privateMethod(this, _QueryObserver_instances, clearStaleTimeout_fn).call(this);
  const staleTime = resolveStaleTime(
    this.options.staleTime,
    __privateGet(this, _currentQuery)
  );
  if (environmentManager.isServer() || __privateGet(this, _currentResult).isStale || !isValidTimeout(staleTime)) {
    return;
  }
  const time = timeUntilStale(__privateGet(this, _currentResult).dataUpdatedAt, staleTime);
  const timeout2 = time + 1;
  __privateSet(this, _staleTimeoutId, timeoutManager.setTimeout(() => {
    if (!__privateGet(this, _currentResult).isStale) {
      this.updateResult();
    }
  }, timeout2));
}, computeRefetchInterval_fn = function() {
  return (typeof this.options.refetchInterval === "function" ? this.options.refetchInterval(__privateGet(this, _currentQuery)) : this.options.refetchInterval) ?? false;
}, updateRefetchInterval_fn = function(nextInterval) {
  __privateMethod(this, _QueryObserver_instances, clearRefetchInterval_fn).call(this);
  __privateSet(this, _currentRefetchInterval, nextInterval);
  if (environmentManager.isServer() || resolveEnabled(this.options.enabled, __privateGet(this, _currentQuery)) === false || !isValidTimeout(__privateGet(this, _currentRefetchInterval)) || __privateGet(this, _currentRefetchInterval) === 0) {
    return;
  }
  __privateSet(this, _refetchIntervalId, timeoutManager.setInterval(() => {
    if (this.options.refetchIntervalInBackground || focusManager.isFocused()) {
      __privateMethod(this, _QueryObserver_instances, executeFetch_fn).call(this);
    }
  }, __privateGet(this, _currentRefetchInterval)));
}, updateTimers_fn = function() {
  __privateMethod(this, _QueryObserver_instances, updateStaleTimeout_fn).call(this);
  __privateMethod(this, _QueryObserver_instances, updateRefetchInterval_fn).call(this, __privateMethod(this, _QueryObserver_instances, computeRefetchInterval_fn).call(this));
}, clearStaleTimeout_fn = function() {
  if (__privateGet(this, _staleTimeoutId)) {
    timeoutManager.clearTimeout(__privateGet(this, _staleTimeoutId));
    __privateSet(this, _staleTimeoutId, void 0);
  }
}, clearRefetchInterval_fn = function() {
  if (__privateGet(this, _refetchIntervalId)) {
    timeoutManager.clearInterval(__privateGet(this, _refetchIntervalId));
    __privateSet(this, _refetchIntervalId, void 0);
  }
}, updateQuery_fn = function() {
  const query = __privateGet(this, _client).getQueryCache().build(__privateGet(this, _client), this.options);
  if (query === __privateGet(this, _currentQuery)) {
    return;
  }
  const prevQuery = __privateGet(this, _currentQuery);
  __privateSet(this, _currentQuery, query);
  __privateSet(this, _currentQueryInitialState, query.state);
  if (this.hasListeners()) {
    prevQuery == null ? void 0 : prevQuery.removeObserver(this);
    query.addObserver(this);
  }
}, notify_fn = function(notifyOptions) {
  notifyManager.batch(() => {
    if (notifyOptions.listeners) {
      this.listeners.forEach((listener) => {
        listener(__privateGet(this, _currentResult));
      });
    }
    __privateGet(this, _client).getQueryCache().notify({
      query: __privateGet(this, _currentQuery),
      type: "observerResultsUpdated"
    });
  });
}, _a);
function shouldLoadOnMount(query, options) {
  return resolveEnabled(options.enabled, query) !== false && query.state.data === void 0 && !(query.state.status === "error" && options.retryOnMount === false);
}
function shouldFetchOnMount(query, options) {
  return shouldLoadOnMount(query, options) || query.state.data !== void 0 && shouldFetchOn(query, options, options.refetchOnMount);
}
function shouldFetchOn(query, options, field) {
  if (resolveEnabled(options.enabled, query) !== false && resolveStaleTime(options.staleTime, query) !== "static") {
    const value = typeof field === "function" ? field(query) : field;
    return value === "always" || value !== false && isStale(query, options);
  }
  return false;
}
function shouldFetchOptionally(query, prevQuery, options, prevOptions) {
  return (query !== prevQuery || resolveEnabled(prevOptions.enabled, query) === false) && (!options.suspense || query.state.status !== "error") && isStale(query, options);
}
function isStale(query, options) {
  return resolveEnabled(options.enabled, query) !== false && query.isStaleByTime(resolveStaleTime(options.staleTime, query));
}
function shouldAssignObserverCurrentProperties(observer, optimisticResult) {
  if (!shallowEqualObjects(observer.getCurrentResult(), optimisticResult)) {
    return true;
  }
  return false;
}
var IsRestoringContext = reactExports.createContext(false);
var useIsRestoring = () => reactExports.useContext(IsRestoringContext);
IsRestoringContext.Provider;
function createValue() {
  let isReset = false;
  return {
    clearReset: () => {
      isReset = false;
    },
    reset: () => {
      isReset = true;
    },
    isReset: () => {
      return isReset;
    }
  };
}
var QueryErrorResetBoundaryContext = reactExports.createContext(createValue());
var useQueryErrorResetBoundary = () => reactExports.useContext(QueryErrorResetBoundaryContext);
var ensurePreventErrorBoundaryRetry = (options, errorResetBoundary, query) => {
  const throwOnError = (query == null ? void 0 : query.state.error) && typeof options.throwOnError === "function" ? shouldThrowError(options.throwOnError, [query.state.error, query]) : options.throwOnError;
  if (options.suspense || options.experimental_prefetchInRender || throwOnError) {
    if (!errorResetBoundary.isReset()) {
      options.retryOnMount = false;
    }
  }
};
var useClearResetErrorBoundary = (errorResetBoundary) => {
  reactExports.useEffect(() => {
    errorResetBoundary.clearReset();
  }, [errorResetBoundary]);
};
var getHasError = ({
  result,
  errorResetBoundary,
  throwOnError,
  query,
  suspense
}) => {
  return result.isError && !errorResetBoundary.isReset() && !result.isFetching && query && (suspense && result.data === void 0 || shouldThrowError(throwOnError, [result.error, query]));
};
var ensureSuspenseTimers = (defaultedOptions) => {
  if (defaultedOptions.suspense) {
    const MIN_SUSPENSE_TIME_MS = 1e3;
    const clamp = (value) => value === "static" ? value : Math.max(value ?? MIN_SUSPENSE_TIME_MS, MIN_SUSPENSE_TIME_MS);
    const originalStaleTime = defaultedOptions.staleTime;
    defaultedOptions.staleTime = typeof originalStaleTime === "function" ? (...args) => clamp(originalStaleTime(...args)) : clamp(originalStaleTime);
    if (typeof defaultedOptions.gcTime === "number") {
      defaultedOptions.gcTime = Math.max(
        defaultedOptions.gcTime,
        MIN_SUSPENSE_TIME_MS
      );
    }
  }
};
var willFetch = (result, isRestoring) => result.isLoading && result.isFetching && !isRestoring;
var shouldSuspend = (defaultedOptions, result) => (defaultedOptions == null ? void 0 : defaultedOptions.suspense) && result.isPending;
var fetchOptimistic = (defaultedOptions, observer, errorResetBoundary) => observer.fetchOptimistic(defaultedOptions).catch(() => {
  errorResetBoundary.clearReset();
});
function useBaseQuery(options, Observer, queryClient) {
  var _a2, _b, _c, _d;
  const isRestoring = useIsRestoring();
  const errorResetBoundary = useQueryErrorResetBoundary();
  const client = useQueryClient();
  const defaultedOptions = client.defaultQueryOptions(options);
  (_b = (_a2 = client.getDefaultOptions().queries) == null ? void 0 : _a2._experimental_beforeQuery) == null ? void 0 : _b.call(
    _a2,
    defaultedOptions
  );
  const query = client.getQueryCache().get(defaultedOptions.queryHash);
  defaultedOptions._optimisticResults = isRestoring ? "isRestoring" : "optimistic";
  ensureSuspenseTimers(defaultedOptions);
  ensurePreventErrorBoundaryRetry(defaultedOptions, errorResetBoundary, query);
  useClearResetErrorBoundary(errorResetBoundary);
  const isNewCacheEntry = !client.getQueryCache().get(defaultedOptions.queryHash);
  const [observer] = reactExports.useState(
    () => new Observer(
      client,
      defaultedOptions
    )
  );
  const result = observer.getOptimisticResult(defaultedOptions);
  const shouldSubscribe = !isRestoring && options.subscribed !== false;
  reactExports.useSyncExternalStore(
    reactExports.useCallback(
      (onStoreChange) => {
        const unsubscribe = shouldSubscribe ? observer.subscribe(notifyManager.batchCalls(onStoreChange)) : noop;
        observer.updateResult();
        return unsubscribe;
      },
      [observer, shouldSubscribe]
    ),
    () => observer.getCurrentResult(),
    () => observer.getCurrentResult()
  );
  reactExports.useEffect(() => {
    observer.setOptions(defaultedOptions);
  }, [defaultedOptions, observer]);
  if (shouldSuspend(defaultedOptions, result)) {
    throw fetchOptimistic(defaultedOptions, observer, errorResetBoundary);
  }
  if (getHasError({
    result,
    errorResetBoundary,
    throwOnError: defaultedOptions.throwOnError,
    query,
    suspense: defaultedOptions.suspense
  })) {
    throw result.error;
  }
  (_d = (_c = client.getDefaultOptions().queries) == null ? void 0 : _c._experimental_afterQuery) == null ? void 0 : _d.call(
    _c,
    defaultedOptions,
    result
  );
  if (defaultedOptions.experimental_prefetchInRender && !environmentManager.isServer() && willFetch(result, isRestoring)) {
    const promise = isNewCacheEntry ? (
      // Fetch immediately on render in order to ensure `.promise` is resolved even if the component is unmounted
      fetchOptimistic(defaultedOptions, observer, errorResetBoundary)
    ) : (
      // subscribe to the "cache promise" so that we can finalize the currentThenable once data comes in
      query == null ? void 0 : query.promise
    );
    promise == null ? void 0 : promise.catch(noop).finally(() => {
      observer.updateResult();
    });
  }
  return !defaultedOptions.notifyOnChangeProps ? observer.trackResult(result) : result;
}
function useQuery(options, queryClient) {
  return useBaseQuery(options, QueryObserver);
}
function hasAccessControl(actor) {
  return typeof actor === "object" && actor !== null && "_initializeAccessControl" in actor;
}
const ACTOR_QUERY_KEY = "actor";
function useActor(createActor2) {
  const { identity, isAuthenticated } = useInternetIdentity();
  const queryClient = useQueryClient();
  const actorQuery = useQuery({
    queryKey: [ACTOR_QUERY_KEY, identity == null ? void 0 : identity.getPrincipal().toString()],
    queryFn: async () => {
      if (!isAuthenticated) {
        return await createActorWithConfig(createActor2);
      }
      const actorOptions = {
        agentOptions: {
          identity
        }
      };
      const actor = await createActorWithConfig(createActor2, actorOptions);
      if (hasAccessControl(actor)) {
        await actor._initializeAccessControl();
      }
      return actor;
    },
    // Only refetch when identity changes
    staleTime: Number.POSITIVE_INFINITY,
    // This will cause the actor to be recreated when the identity changes
    enabled: true
  });
  reactExports.useEffect(() => {
    if (actorQuery.data) {
      queryClient.invalidateQueries({
        predicate: (query) => {
          return !query.queryKey.includes(ACTOR_QUERY_KEY);
        }
      });
      queryClient.refetchQueries({
        predicate: (query) => {
          return !query.queryKey.includes(ACTOR_QUERY_KEY);
        }
      });
    }
  }, [actorQuery.data, queryClient]);
  return {
    actor: actorQuery.data || null,
    isFetching: actorQuery.isFetching
  };
}
const _ImmutableObjectStorageCreateCertificateResult = Record({
  "method": Text,
  "blob_hash": Text
});
const _ImmutableObjectStorageRefillInformation = Record({
  "proposed_top_up_amount": Opt(Nat)
});
const _ImmutableObjectStorageRefillResult = Record({
  "success": Opt(Bool),
  "topped_up_amount": Opt(Nat)
});
const OpenSourceEntry = Record({
  "url": Opt(Text),
  "contributions": Vec(Text),
  "role": Text,
  "description": Text,
  "project": Text
});
const ContactSection = Record({
  "linkedIn": Text,
  "fullName": Text,
  "email": Text,
  "website": Text,
  "phone": Text,
  "location": Text,
  "github": Text
});
const VolunteerEntry = Record({
  "endDate": Text,
  "role": Text,
  "description": Text,
  "organization": Text,
  "startDate": Text
});
const ProjectEntry = Record({
  "url": Opt(Text),
  "bullets": Vec(Text),
  "name": Text,
  "description": Text,
  "technologies": Vec(Text)
});
const EducationEntry = Record({
  "gpa": Opt(Text),
  "field": Text,
  "endDate": Text,
  "institution": Text,
  "degree": Text,
  "startDate": Text
});
const LanguageEntry = Record({
  "language": Text,
  "proficiency": Text
});
const ExperienceEntry = Record({
  "title": Text,
  "endDate": Text,
  "bullets": Vec(Text),
  "company": Text,
  "isCurrent": Bool,
  "location": Text,
  "startDate": Text
});
const SummarySection = Record({ "content": Text });
const AwardEntry = Record({
  "title": Text,
  "date": Text,
  "description": Text,
  "issuer": Text
});
const PublicationEntry = Record({
  "url": Opt(Text),
  "title": Text,
  "date": Text,
  "publisher": Text,
  "description": Text
});
const TechSkillProficiency = Record({
  "level": Nat,
  "skill": Text
});
const CertificationEntry = Record({
  "url": Opt(Text),
  "date": Text,
  "name": Text,
  "issuer": Text,
  "credentialId": Opt(Text)
});
const SkillGroup = Record({
  "category": Text,
  "skills": Vec(Text)
});
const ResumeSections = Record({
  "openSourceContributions": Vec(OpenSourceEntry),
  "contact": Opt(ContactSection),
  "volunteerWork": Vec(VolunteerEntry),
  "projects": Vec(ProjectEntry),
  "education": Vec(EducationEntry),
  "languages": Vec(LanguageEntry),
  "experience": Vec(ExperienceEntry),
  "summary": Opt(SummarySection),
  "awards": Vec(AwardEntry),
  "publications": Vec(PublicationEntry),
  "techSkillsProficiency": Vec(TechSkillProficiency),
  "certifications": Vec(CertificationEntry),
  "skills": Vec(SkillGroup)
});
const ResumeInput = Record({
  "title": Text,
  "templateId": Nat,
  "targetRole": Text,
  "sections": ResumeSections
});
const ResumeId = Nat;
const UserId = Principal$1;
const Timestamp = Int;
const ShareToken = Text;
const Resume = Record({
  "id": ResumeId,
  "title": Text,
  "owner": UserId,
  "templateId": Nat,
  "createdAt": Timestamp,
  "shareToken": ShareToken,
  "updatedAt": Timestamp,
  "targetRole": Text,
  "sections": ResumeSections,
  "isPublic": Bool
});
const ExternalBlob = Vec(Nat8);
const PdfRecord = Record({
  "owner": UserId,
  "blob": ExternalBlob,
  "resumeId": ResumeId,
  "updatedAt": Timestamp
});
const TailoringId = Nat;
const TailoringSuggestion = Record({
  "sectionName": Text,
  "suggested": Text,
  "original": Text,
  "reason": Text
});
const TailoringSession = Record({
  "id": TailoringId,
  "suggestions": Vec(TailoringSuggestion),
  "owner": UserId,
  "jobDescription": Text,
  "createdAt": Timestamp,
  "matchScore": Nat,
  "resumeId": ResumeId
});
const TemplateCategory = Variant({
  "ats": Null,
  "creative": Null,
  "minimal": Null,
  "modern": Null
});
const ResumeTemplate = Record({
  "id": Nat,
  "name": Text,
  "description": Text,
  "category": TemplateCategory,
  "colorScheme": Text
});
Service({
  "_immutableObjectStorageBlobsAreLive": Func(
    [Vec(Vec(Nat8))],
    [Vec(Bool)],
    ["query"]
  ),
  "_immutableObjectStorageBlobsToDelete": Func(
    [],
    [Vec(Vec(Nat8))],
    ["query"]
  ),
  "_immutableObjectStorageConfirmBlobDeletion": Func(
    [Vec(Vec(Nat8))],
    [],
    []
  ),
  "_immutableObjectStorageCreateCertificate": Func(
    [Text],
    [_ImmutableObjectStorageCreateCertificateResult],
    []
  ),
  "_immutableObjectStorageRefillCashier": Func(
    [Opt(_ImmutableObjectStorageRefillInformation)],
    [_ImmutableObjectStorageRefillResult],
    []
  ),
  "_immutableObjectStorageUpdateGatewayPrincipals": Func([], [], []),
  "createResume": Func([ResumeInput], [Resume], []),
  "deletePDF": Func([ResumeId], [Bool], []),
  "deleteResume": Func([ResumeId], [Bool], []),
  "duplicateResume": Func([ResumeId], [Opt(Resume)], []),
  "getPDF": Func([ResumeId], [Opt(PdfRecord)], ["query"]),
  "getPublicResume": Func([ShareToken], [Opt(Resume)], ["query"]),
  "getResume": Func([ResumeId], [Opt(Resume)], ["query"]),
  "listResumes": Func([], [Vec(Resume)], ["query"]),
  "listTailoringSessions": Func(
    [ResumeId],
    [Vec(TailoringSession)],
    ["query"]
  ),
  "listTemplates": Func([], [Vec(ResumeTemplate)], ["query"]),
  "setResumePublic": Func([ResumeId, Bool], [Bool], []),
  "storePDF": Func([ResumeId, ExternalBlob], [Bool], []),
  "storeTailoringResult": Func(
    [ResumeId, Text, Vec(TailoringSuggestion), Nat],
    [TailoringSession],
    []
  ),
  "tailorResume": Func([ResumeId, Text], [TailoringSession], []),
  "updateResume": Func([ResumeId, ResumeInput], [Bool], [])
});
const idlFactory = ({ IDL: IDL2 }) => {
  const _ImmutableObjectStorageCreateCertificateResult2 = IDL2.Record({
    "method": IDL2.Text,
    "blob_hash": IDL2.Text
  });
  const _ImmutableObjectStorageRefillInformation2 = IDL2.Record({
    "proposed_top_up_amount": IDL2.Opt(IDL2.Nat)
  });
  const _ImmutableObjectStorageRefillResult2 = IDL2.Record({
    "success": IDL2.Opt(IDL2.Bool),
    "topped_up_amount": IDL2.Opt(IDL2.Nat)
  });
  const OpenSourceEntry2 = IDL2.Record({
    "url": IDL2.Opt(IDL2.Text),
    "contributions": IDL2.Vec(IDL2.Text),
    "role": IDL2.Text,
    "description": IDL2.Text,
    "project": IDL2.Text
  });
  const ContactSection2 = IDL2.Record({
    "linkedIn": IDL2.Text,
    "fullName": IDL2.Text,
    "email": IDL2.Text,
    "website": IDL2.Text,
    "phone": IDL2.Text,
    "location": IDL2.Text,
    "github": IDL2.Text
  });
  const VolunteerEntry2 = IDL2.Record({
    "endDate": IDL2.Text,
    "role": IDL2.Text,
    "description": IDL2.Text,
    "organization": IDL2.Text,
    "startDate": IDL2.Text
  });
  const ProjectEntry2 = IDL2.Record({
    "url": IDL2.Opt(IDL2.Text),
    "bullets": IDL2.Vec(IDL2.Text),
    "name": IDL2.Text,
    "description": IDL2.Text,
    "technologies": IDL2.Vec(IDL2.Text)
  });
  const EducationEntry2 = IDL2.Record({
    "gpa": IDL2.Opt(IDL2.Text),
    "field": IDL2.Text,
    "endDate": IDL2.Text,
    "institution": IDL2.Text,
    "degree": IDL2.Text,
    "startDate": IDL2.Text
  });
  const LanguageEntry2 = IDL2.Record({
    "language": IDL2.Text,
    "proficiency": IDL2.Text
  });
  const ExperienceEntry2 = IDL2.Record({
    "title": IDL2.Text,
    "endDate": IDL2.Text,
    "bullets": IDL2.Vec(IDL2.Text),
    "company": IDL2.Text,
    "isCurrent": IDL2.Bool,
    "location": IDL2.Text,
    "startDate": IDL2.Text
  });
  const SummarySection2 = IDL2.Record({ "content": IDL2.Text });
  const AwardEntry2 = IDL2.Record({
    "title": IDL2.Text,
    "date": IDL2.Text,
    "description": IDL2.Text,
    "issuer": IDL2.Text
  });
  const PublicationEntry2 = IDL2.Record({
    "url": IDL2.Opt(IDL2.Text),
    "title": IDL2.Text,
    "date": IDL2.Text,
    "publisher": IDL2.Text,
    "description": IDL2.Text
  });
  const TechSkillProficiency2 = IDL2.Record({
    "level": IDL2.Nat,
    "skill": IDL2.Text
  });
  const CertificationEntry2 = IDL2.Record({
    "url": IDL2.Opt(IDL2.Text),
    "date": IDL2.Text,
    "name": IDL2.Text,
    "issuer": IDL2.Text,
    "credentialId": IDL2.Opt(IDL2.Text)
  });
  const SkillGroup2 = IDL2.Record({
    "category": IDL2.Text,
    "skills": IDL2.Vec(IDL2.Text)
  });
  const ResumeSections2 = IDL2.Record({
    "openSourceContributions": IDL2.Vec(OpenSourceEntry2),
    "contact": IDL2.Opt(ContactSection2),
    "volunteerWork": IDL2.Vec(VolunteerEntry2),
    "projects": IDL2.Vec(ProjectEntry2),
    "education": IDL2.Vec(EducationEntry2),
    "languages": IDL2.Vec(LanguageEntry2),
    "experience": IDL2.Vec(ExperienceEntry2),
    "summary": IDL2.Opt(SummarySection2),
    "awards": IDL2.Vec(AwardEntry2),
    "publications": IDL2.Vec(PublicationEntry2),
    "techSkillsProficiency": IDL2.Vec(TechSkillProficiency2),
    "certifications": IDL2.Vec(CertificationEntry2),
    "skills": IDL2.Vec(SkillGroup2)
  });
  const ResumeInput2 = IDL2.Record({
    "title": IDL2.Text,
    "templateId": IDL2.Nat,
    "targetRole": IDL2.Text,
    "sections": ResumeSections2
  });
  const ResumeId2 = IDL2.Nat;
  const UserId2 = IDL2.Principal;
  const Timestamp2 = IDL2.Int;
  const ShareToken2 = IDL2.Text;
  const Resume2 = IDL2.Record({
    "id": ResumeId2,
    "title": IDL2.Text,
    "owner": UserId2,
    "templateId": IDL2.Nat,
    "createdAt": Timestamp2,
    "shareToken": ShareToken2,
    "updatedAt": Timestamp2,
    "targetRole": IDL2.Text,
    "sections": ResumeSections2,
    "isPublic": IDL2.Bool
  });
  const ExternalBlob2 = IDL2.Vec(IDL2.Nat8);
  const PdfRecord2 = IDL2.Record({
    "owner": UserId2,
    "blob": ExternalBlob2,
    "resumeId": ResumeId2,
    "updatedAt": Timestamp2
  });
  const TailoringId2 = IDL2.Nat;
  const TailoringSuggestion2 = IDL2.Record({
    "sectionName": IDL2.Text,
    "suggested": IDL2.Text,
    "original": IDL2.Text,
    "reason": IDL2.Text
  });
  const TailoringSession2 = IDL2.Record({
    "id": TailoringId2,
    "suggestions": IDL2.Vec(TailoringSuggestion2),
    "owner": UserId2,
    "jobDescription": IDL2.Text,
    "createdAt": Timestamp2,
    "matchScore": IDL2.Nat,
    "resumeId": ResumeId2
  });
  const TemplateCategory2 = IDL2.Variant({
    "ats": IDL2.Null,
    "creative": IDL2.Null,
    "minimal": IDL2.Null,
    "modern": IDL2.Null
  });
  const ResumeTemplate2 = IDL2.Record({
    "id": IDL2.Nat,
    "name": IDL2.Text,
    "description": IDL2.Text,
    "category": TemplateCategory2,
    "colorScheme": IDL2.Text
  });
  return IDL2.Service({
    "_immutableObjectStorageBlobsAreLive": IDL2.Func(
      [IDL2.Vec(IDL2.Vec(IDL2.Nat8))],
      [IDL2.Vec(IDL2.Bool)],
      ["query"]
    ),
    "_immutableObjectStorageBlobsToDelete": IDL2.Func(
      [],
      [IDL2.Vec(IDL2.Vec(IDL2.Nat8))],
      ["query"]
    ),
    "_immutableObjectStorageConfirmBlobDeletion": IDL2.Func(
      [IDL2.Vec(IDL2.Vec(IDL2.Nat8))],
      [],
      []
    ),
    "_immutableObjectStorageCreateCertificate": IDL2.Func(
      [IDL2.Text],
      [_ImmutableObjectStorageCreateCertificateResult2],
      []
    ),
    "_immutableObjectStorageRefillCashier": IDL2.Func(
      [IDL2.Opt(_ImmutableObjectStorageRefillInformation2)],
      [_ImmutableObjectStorageRefillResult2],
      []
    ),
    "_immutableObjectStorageUpdateGatewayPrincipals": IDL2.Func([], [], []),
    "createResume": IDL2.Func([ResumeInput2], [Resume2], []),
    "deletePDF": IDL2.Func([ResumeId2], [IDL2.Bool], []),
    "deleteResume": IDL2.Func([ResumeId2], [IDL2.Bool], []),
    "duplicateResume": IDL2.Func([ResumeId2], [IDL2.Opt(Resume2)], []),
    "getPDF": IDL2.Func([ResumeId2], [IDL2.Opt(PdfRecord2)], ["query"]),
    "getPublicResume": IDL2.Func([ShareToken2], [IDL2.Opt(Resume2)], ["query"]),
    "getResume": IDL2.Func([ResumeId2], [IDL2.Opt(Resume2)], ["query"]),
    "listResumes": IDL2.Func([], [IDL2.Vec(Resume2)], ["query"]),
    "listTailoringSessions": IDL2.Func(
      [ResumeId2],
      [IDL2.Vec(TailoringSession2)],
      ["query"]
    ),
    "listTemplates": IDL2.Func([], [IDL2.Vec(ResumeTemplate2)], ["query"]),
    "setResumePublic": IDL2.Func([ResumeId2, IDL2.Bool], [IDL2.Bool], []),
    "storePDF": IDL2.Func([ResumeId2, ExternalBlob2], [IDL2.Bool], []),
    "storeTailoringResult": IDL2.Func(
      [ResumeId2, IDL2.Text, IDL2.Vec(TailoringSuggestion2), IDL2.Nat],
      [TailoringSession2],
      []
    ),
    "tailorResume": IDL2.Func([ResumeId2, IDL2.Text], [TailoringSession2], []),
    "updateResume": IDL2.Func([ResumeId2, ResumeInput2], [IDL2.Bool], [])
  });
};
function candid_some(value) {
  return [
    value
  ];
}
function candid_none() {
  return [];
}
function record_opt_to_undefined(arg) {
  return arg == null ? void 0 : arg;
}
class Backend {
  constructor(actor, _uploadFile, _downloadFile, processError) {
    this.actor = actor;
    this._uploadFile = _uploadFile;
    this._downloadFile = _downloadFile;
    this.processError = processError;
  }
  async _immutableObjectStorageBlobsAreLive(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor._immutableObjectStorageBlobsAreLive(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor._immutableObjectStorageBlobsAreLive(arg0);
      return result;
    }
  }
  async _immutableObjectStorageBlobsToDelete() {
    if (this.processError) {
      try {
        const result = await this.actor._immutableObjectStorageBlobsToDelete();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor._immutableObjectStorageBlobsToDelete();
      return result;
    }
  }
  async _immutableObjectStorageConfirmBlobDeletion(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor._immutableObjectStorageConfirmBlobDeletion(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor._immutableObjectStorageConfirmBlobDeletion(arg0);
      return result;
    }
  }
  async _immutableObjectStorageCreateCertificate(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor._immutableObjectStorageCreateCertificate(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor._immutableObjectStorageCreateCertificate(arg0);
      return result;
    }
  }
  async _immutableObjectStorageRefillCashier(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor._immutableObjectStorageRefillCashier(to_candid_opt_n1(this._uploadFile, this._downloadFile, arg0));
        return from_candid__ImmutableObjectStorageRefillResult_n4(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor._immutableObjectStorageRefillCashier(to_candid_opt_n1(this._uploadFile, this._downloadFile, arg0));
      return from_candid__ImmutableObjectStorageRefillResult_n4(this._uploadFile, this._downloadFile, result);
    }
  }
  async _immutableObjectStorageUpdateGatewayPrincipals() {
    if (this.processError) {
      try {
        const result = await this.actor._immutableObjectStorageUpdateGatewayPrincipals();
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor._immutableObjectStorageUpdateGatewayPrincipals();
      return result;
    }
  }
  async createResume(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.createResume(to_candid_ResumeInput_n8(this._uploadFile, this._downloadFile, arg0));
        return from_candid_Resume_n27(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.createResume(to_candid_ResumeInput_n8(this._uploadFile, this._downloadFile, arg0));
      return from_candid_Resume_n27(this._uploadFile, this._downloadFile, result);
    }
  }
  async deletePDF(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deletePDF(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deletePDF(arg0);
      return result;
    }
  }
  async deleteResume(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.deleteResume(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.deleteResume(arg0);
      return result;
    }
  }
  async duplicateResume(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.duplicateResume(arg0);
        return from_candid_opt_n49(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.duplicateResume(arg0);
      return from_candid_opt_n49(this._uploadFile, this._downloadFile, result);
    }
  }
  async getPDF(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getPDF(arg0);
        return from_candid_opt_n50(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getPDF(arg0);
      return from_candid_opt_n50(this._uploadFile, this._downloadFile, result);
    }
  }
  async getPublicResume(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getPublicResume(arg0);
        return from_candid_opt_n49(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getPublicResume(arg0);
      return from_candid_opt_n49(this._uploadFile, this._downloadFile, result);
    }
  }
  async getResume(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.getResume(arg0);
        return from_candid_opt_n49(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.getResume(arg0);
      return from_candid_opt_n49(this._uploadFile, this._downloadFile, result);
    }
  }
  async listResumes() {
    if (this.processError) {
      try {
        const result = await this.actor.listResumes();
        return from_candid_vec_n54(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listResumes();
      return from_candid_vec_n54(this._uploadFile, this._downloadFile, result);
    }
  }
  async listTailoringSessions(arg0) {
    if (this.processError) {
      try {
        const result = await this.actor.listTailoringSessions(arg0);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listTailoringSessions(arg0);
      return result;
    }
  }
  async listTemplates() {
    if (this.processError) {
      try {
        const result = await this.actor.listTemplates();
        return from_candid_vec_n55(this._uploadFile, this._downloadFile, result);
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.listTemplates();
      return from_candid_vec_n55(this._uploadFile, this._downloadFile, result);
    }
  }
  async setResumePublic(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.setResumePublic(arg0, arg1);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.setResumePublic(arg0, arg1);
      return result;
    }
  }
  async storePDF(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.storePDF(arg0, await to_candid_ExternalBlob_n60(this._uploadFile, this._downloadFile, arg1));
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.storePDF(arg0, await to_candid_ExternalBlob_n60(this._uploadFile, this._downloadFile, arg1));
      return result;
    }
  }
  async storeTailoringResult(arg0, arg1, arg2, arg3) {
    if (this.processError) {
      try {
        const result = await this.actor.storeTailoringResult(arg0, arg1, arg2, arg3);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.storeTailoringResult(arg0, arg1, arg2, arg3);
      return result;
    }
  }
  async tailorResume(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.tailorResume(arg0, arg1);
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.tailorResume(arg0, arg1);
      return result;
    }
  }
  async updateResume(arg0, arg1) {
    if (this.processError) {
      try {
        const result = await this.actor.updateResume(arg0, to_candid_ResumeInput_n8(this._uploadFile, this._downloadFile, arg1));
        return result;
      } catch (e) {
        this.processError(e);
        throw new Error("unreachable");
      }
    } else {
      const result = await this.actor.updateResume(arg0, to_candid_ResumeInput_n8(this._uploadFile, this._downloadFile, arg1));
      return result;
    }
  }
}
function from_candid_CertificationEntry_n47(_uploadFile, _downloadFile, value) {
  return from_candid_record_n48(_uploadFile, _downloadFile, value);
}
function from_candid_EducationEntry_n40(_uploadFile, _downloadFile, value) {
  return from_candid_record_n41(_uploadFile, _downloadFile, value);
}
async function from_candid_ExternalBlob_n53(_uploadFile, _downloadFile, value) {
  return await _downloadFile(value);
}
function from_candid_OpenSourceEntry_n32(_uploadFile, _downloadFile, value) {
  return from_candid_record_n33(_uploadFile, _downloadFile, value);
}
async function from_candid_PdfRecord_n51(_uploadFile, _downloadFile, value) {
  return await from_candid_record_n52(_uploadFile, _downloadFile, value);
}
function from_candid_ProjectEntry_n37(_uploadFile, _downloadFile, value) {
  return from_candid_record_n38(_uploadFile, _downloadFile, value);
}
function from_candid_PublicationEntry_n44(_uploadFile, _downloadFile, value) {
  return from_candid_record_n45(_uploadFile, _downloadFile, value);
}
function from_candid_ResumeSections_n29(_uploadFile, _downloadFile, value) {
  return from_candid_record_n30(_uploadFile, _downloadFile, value);
}
function from_candid_ResumeTemplate_n56(_uploadFile, _downloadFile, value) {
  return from_candid_record_n57(_uploadFile, _downloadFile, value);
}
function from_candid_Resume_n27(_uploadFile, _downloadFile, value) {
  return from_candid_record_n28(_uploadFile, _downloadFile, value);
}
function from_candid_TemplateCategory_n58(_uploadFile, _downloadFile, value) {
  return from_candid_variant_n59(_uploadFile, _downloadFile, value);
}
function from_candid__ImmutableObjectStorageRefillResult_n4(_uploadFile, _downloadFile, value) {
  return from_candid_record_n5(_uploadFile, _downloadFile, value);
}
function from_candid_opt_n34(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : value[0];
}
function from_candid_opt_n35(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : value[0];
}
function from_candid_opt_n42(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : value[0];
}
function from_candid_opt_n49(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : from_candid_Resume_n27(_uploadFile, _downloadFile, value[0]);
}
async function from_candid_opt_n50(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : await from_candid_PdfRecord_n51(_uploadFile, _downloadFile, value[0]);
}
function from_candid_opt_n6(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : value[0];
}
function from_candid_opt_n7(_uploadFile, _downloadFile, value) {
  return value.length === 0 ? null : value[0];
}
function from_candid_record_n28(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    title: value.title,
    owner: value.owner,
    templateId: value.templateId,
    createdAt: value.createdAt,
    shareToken: value.shareToken,
    updatedAt: value.updatedAt,
    targetRole: value.targetRole,
    sections: from_candid_ResumeSections_n29(_uploadFile, _downloadFile, value.sections),
    isPublic: value.isPublic
  };
}
function from_candid_record_n30(_uploadFile, _downloadFile, value) {
  return {
    openSourceContributions: from_candid_vec_n31(_uploadFile, _downloadFile, value.openSourceContributions),
    contact: record_opt_to_undefined(from_candid_opt_n35(_uploadFile, _downloadFile, value.contact)),
    volunteerWork: value.volunteerWork,
    projects: from_candid_vec_n36(_uploadFile, _downloadFile, value.projects),
    education: from_candid_vec_n39(_uploadFile, _downloadFile, value.education),
    languages: value.languages,
    experience: value.experience,
    summary: record_opt_to_undefined(from_candid_opt_n42(_uploadFile, _downloadFile, value.summary)),
    awards: value.awards,
    publications: from_candid_vec_n43(_uploadFile, _downloadFile, value.publications),
    techSkillsProficiency: value.techSkillsProficiency,
    certifications: from_candid_vec_n46(_uploadFile, _downloadFile, value.certifications),
    skills: value.skills
  };
}
function from_candid_record_n33(_uploadFile, _downloadFile, value) {
  return {
    url: record_opt_to_undefined(from_candid_opt_n34(_uploadFile, _downloadFile, value.url)),
    contributions: value.contributions,
    role: value.role,
    description: value.description,
    project: value.project
  };
}
function from_candid_record_n38(_uploadFile, _downloadFile, value) {
  return {
    url: record_opt_to_undefined(from_candid_opt_n34(_uploadFile, _downloadFile, value.url)),
    bullets: value.bullets,
    name: value.name,
    description: value.description,
    technologies: value.technologies
  };
}
function from_candid_record_n41(_uploadFile, _downloadFile, value) {
  return {
    gpa: record_opt_to_undefined(from_candid_opt_n34(_uploadFile, _downloadFile, value.gpa)),
    field: value.field,
    endDate: value.endDate,
    institution: value.institution,
    degree: value.degree,
    startDate: value.startDate
  };
}
function from_candid_record_n45(_uploadFile, _downloadFile, value) {
  return {
    url: record_opt_to_undefined(from_candid_opt_n34(_uploadFile, _downloadFile, value.url)),
    title: value.title,
    date: value.date,
    publisher: value.publisher,
    description: value.description
  };
}
function from_candid_record_n48(_uploadFile, _downloadFile, value) {
  return {
    url: record_opt_to_undefined(from_candid_opt_n34(_uploadFile, _downloadFile, value.url)),
    date: value.date,
    name: value.name,
    issuer: value.issuer,
    credentialId: record_opt_to_undefined(from_candid_opt_n34(_uploadFile, _downloadFile, value.credentialId))
  };
}
function from_candid_record_n5(_uploadFile, _downloadFile, value) {
  return {
    success: record_opt_to_undefined(from_candid_opt_n6(_uploadFile, _downloadFile, value.success)),
    topped_up_amount: record_opt_to_undefined(from_candid_opt_n7(_uploadFile, _downloadFile, value.topped_up_amount))
  };
}
async function from_candid_record_n52(_uploadFile, _downloadFile, value) {
  return {
    owner: value.owner,
    blob: await from_candid_ExternalBlob_n53(_uploadFile, _downloadFile, value.blob),
    resumeId: value.resumeId,
    updatedAt: value.updatedAt
  };
}
function from_candid_record_n57(_uploadFile, _downloadFile, value) {
  return {
    id: value.id,
    name: value.name,
    description: value.description,
    category: from_candid_TemplateCategory_n58(_uploadFile, _downloadFile, value.category),
    colorScheme: value.colorScheme
  };
}
function from_candid_variant_n59(_uploadFile, _downloadFile, value) {
  return "ats" in value ? "ats" : "creative" in value ? "creative" : "minimal" in value ? "minimal" : "modern" in value ? "modern" : value;
}
function from_candid_vec_n31(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_OpenSourceEntry_n32(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n36(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_ProjectEntry_n37(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n39(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_EducationEntry_n40(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n43(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_PublicationEntry_n44(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n46(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_CertificationEntry_n47(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n54(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_Resume_n27(_uploadFile, _downloadFile, x));
}
function from_candid_vec_n55(_uploadFile, _downloadFile, value) {
  return value.map((x) => from_candid_ResumeTemplate_n56(_uploadFile, _downloadFile, x));
}
function to_candid_CertificationEntry_n25(_uploadFile, _downloadFile, value) {
  return to_candid_record_n26(_uploadFile, _downloadFile, value);
}
function to_candid_EducationEntry_n19(_uploadFile, _downloadFile, value) {
  return to_candid_record_n20(_uploadFile, _downloadFile, value);
}
async function to_candid_ExternalBlob_n60(_uploadFile, _downloadFile, value) {
  return await _uploadFile(value);
}
function to_candid_OpenSourceEntry_n13(_uploadFile, _downloadFile, value) {
  return to_candid_record_n14(_uploadFile, _downloadFile, value);
}
function to_candid_ProjectEntry_n16(_uploadFile, _downloadFile, value) {
  return to_candid_record_n17(_uploadFile, _downloadFile, value);
}
function to_candid_PublicationEntry_n22(_uploadFile, _downloadFile, value) {
  return to_candid_record_n23(_uploadFile, _downloadFile, value);
}
function to_candid_ResumeInput_n8(_uploadFile, _downloadFile, value) {
  return to_candid_record_n9(_uploadFile, _downloadFile, value);
}
function to_candid_ResumeSections_n10(_uploadFile, _downloadFile, value) {
  return to_candid_record_n11(_uploadFile, _downloadFile, value);
}
function to_candid__ImmutableObjectStorageRefillInformation_n2(_uploadFile, _downloadFile, value) {
  return to_candid_record_n3(_uploadFile, _downloadFile, value);
}
function to_candid_opt_n1(_uploadFile, _downloadFile, value) {
  return value === null ? candid_none() : candid_some(to_candid__ImmutableObjectStorageRefillInformation_n2(_uploadFile, _downloadFile, value));
}
function to_candid_record_n11(_uploadFile, _downloadFile, value) {
  return {
    openSourceContributions: to_candid_vec_n12(_uploadFile, _downloadFile, value.openSourceContributions),
    contact: value.contact ? candid_some(value.contact) : candid_none(),
    volunteerWork: value.volunteerWork,
    projects: to_candid_vec_n15(_uploadFile, _downloadFile, value.projects),
    education: to_candid_vec_n18(_uploadFile, _downloadFile, value.education),
    languages: value.languages,
    experience: value.experience,
    summary: value.summary ? candid_some(value.summary) : candid_none(),
    awards: value.awards,
    publications: to_candid_vec_n21(_uploadFile, _downloadFile, value.publications),
    techSkillsProficiency: value.techSkillsProficiency,
    certifications: to_candid_vec_n24(_uploadFile, _downloadFile, value.certifications),
    skills: value.skills
  };
}
function to_candid_record_n14(_uploadFile, _downloadFile, value) {
  return {
    url: value.url ? candid_some(value.url) : candid_none(),
    contributions: value.contributions,
    role: value.role,
    description: value.description,
    project: value.project
  };
}
function to_candid_record_n17(_uploadFile, _downloadFile, value) {
  return {
    url: value.url ? candid_some(value.url) : candid_none(),
    bullets: value.bullets,
    name: value.name,
    description: value.description,
    technologies: value.technologies
  };
}
function to_candid_record_n20(_uploadFile, _downloadFile, value) {
  return {
    gpa: value.gpa ? candid_some(value.gpa) : candid_none(),
    field: value.field,
    endDate: value.endDate,
    institution: value.institution,
    degree: value.degree,
    startDate: value.startDate
  };
}
function to_candid_record_n23(_uploadFile, _downloadFile, value) {
  return {
    url: value.url ? candid_some(value.url) : candid_none(),
    title: value.title,
    date: value.date,
    publisher: value.publisher,
    description: value.description
  };
}
function to_candid_record_n26(_uploadFile, _downloadFile, value) {
  return {
    url: value.url ? candid_some(value.url) : candid_none(),
    date: value.date,
    name: value.name,
    issuer: value.issuer,
    credentialId: value.credentialId ? candid_some(value.credentialId) : candid_none()
  };
}
function to_candid_record_n3(_uploadFile, _downloadFile, value) {
  return {
    proposed_top_up_amount: value.proposed_top_up_amount ? candid_some(value.proposed_top_up_amount) : candid_none()
  };
}
function to_candid_record_n9(_uploadFile, _downloadFile, value) {
  return {
    title: value.title,
    templateId: value.templateId,
    targetRole: value.targetRole,
    sections: to_candid_ResumeSections_n10(_uploadFile, _downloadFile, value.sections)
  };
}
function to_candid_vec_n12(_uploadFile, _downloadFile, value) {
  return value.map((x) => to_candid_OpenSourceEntry_n13(_uploadFile, _downloadFile, x));
}
function to_candid_vec_n15(_uploadFile, _downloadFile, value) {
  return value.map((x) => to_candid_ProjectEntry_n16(_uploadFile, _downloadFile, x));
}
function to_candid_vec_n18(_uploadFile, _downloadFile, value) {
  return value.map((x) => to_candid_EducationEntry_n19(_uploadFile, _downloadFile, x));
}
function to_candid_vec_n21(_uploadFile, _downloadFile, value) {
  return value.map((x) => to_candid_PublicationEntry_n22(_uploadFile, _downloadFile, x));
}
function to_candid_vec_n24(_uploadFile, _downloadFile, value) {
  return value.map((x) => to_candid_CertificationEntry_n25(_uploadFile, _downloadFile, x));
}
function createActor(canisterId, _uploadFile, _downloadFile, options = {}) {
  const agent = options.agent || HttpAgent.createSync({
    ...options.agentOptions
  });
  if (options.agent && options.agentOptions) {
    console.warn("Detected both agent and agentOptions passed to createActor. Ignoring agentOptions and proceeding with the provided agent.");
  }
  const actor = Actor.createActor(idlFactory, {
    agent,
    canisterId,
    ...options.actorOptions
  });
  return new Backend(actor, _uploadFile, _downloadFile, options.processError);
}
export {
  useActor as a,
  createActor as c,
  useQuery as u
};
