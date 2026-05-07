const isAnagram = (str1, str2) => {
  const normalize = (str) => str.toLowerCase().replace(/\s+/g, "");

  const s1 = normalize(str1);
  const s2 = normalize(str2);

  return s1.split("").sort().join("") === s2.split("").sort().join("");
};

const checkAnagram = () => {
  const first = document.getElementById("firstString").value;

  const second = document.getElementById("secondString").value;

  const result = isAnagram(first, second);

  document.getElementById("result").textContent = result
    ? "Це анаграми"
    : "Це не анаграми";
  console.log("Результат перевірки:", result);
};
