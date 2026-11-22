import { useState, useEffect } from "react";

function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(
    function () {
      const timer = setTimeout(function () {
        setDebouncedValue(value);
      }, delay);

      return function () {
        clearTimeout(timer);
      };
    },
    [value, delay],
  );

  return debouncedValue;
}

export default useDebounce;
