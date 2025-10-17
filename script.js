async function getAdvice() {
  const result = await fetch("https://api.adviceslip.com/advice");
  const data = await result.json();
  console.log(data.slip.advice);
  const advice = (document.getElementById("advice").innerText =
    data.slip.advice);
}
