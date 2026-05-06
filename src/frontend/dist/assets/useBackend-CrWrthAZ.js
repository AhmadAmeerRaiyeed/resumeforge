import { a as useActor, c as createActor } from "./backend-BQJ1RzUG.js";
import "./index-DS7juaKh.js";
function useBackend() {
  const { actor, isFetching } = useActor(createActor);
  return { actor, isLoading: isFetching };
}
export {
  useBackend as u
};
