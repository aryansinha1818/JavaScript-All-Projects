const populate = async (value, currency) => {
  let myStr = "";
  url =
    "https://api.currencyapi.com/v3/latest?apikey=cur_live_vKgr7eiyohxxbRWzVarPCAmny9QxCjK2Ffjxsuf8";
  let response = await fetch(url); //response object
  let rJson = await response.json(); //which reads the body of the response and converts it into a JavaScript object or array using the .json() method
  document.querySelector(".output").style.display = "block";

  for (let key of Object.keys(rJson["data"])) {
    myStr += `
      <tr>
        <td>${key}</td>
        <td>${rJson["data"][key]["code"]}</td>
        <td>${Math.round(rJson["data"][key]["value"] * value)}</td>
      </tr>
    `;
    const tableBody = document.querySelector("tbody");
    tableBody.innerHTML = myStr;
  }
};
const btn = document.querySelector(".btn");
btn.addEventListener("click", (e) => {
  e.preventDefault();
  const value = parseInt(
    document.querySelector("input[name='quantity']").value
  );
  const currency = document.querySelector("select[name='currency']").value;
  populate(value, currency);
});
