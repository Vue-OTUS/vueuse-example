import { ref, watch } from "vue";
import { useLocalStorage, useTitle } from "@vueuse/core";

export function useCounter() {
  const count = useLocalStorage("currentNumber", 0);
  const title = useTitle(`Count: ${count.value}`);

  function inc() {
    count.value += 1;
  }

  watch(count, () => (title.value = `Count: ${count.value}`));

  return { count, inc };
}
