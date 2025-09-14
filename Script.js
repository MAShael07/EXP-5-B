function calculateBill() {
      // Prices
      const prices = {
        redvelevt: 500,
        chocolate: 300,
        butterscotch: 450,
        vanilla: 350
      };
      // Quantities
      let redvelvetQty = parseInt(document.getElementById("redvelvet").value) || 0;
      let chocolateQty = parseInt(document.getElementById("chocolate").value) || 0;
      let redvelvetQty = parseInt(document.getElementById("butterscotch").value) || 0;
      let blackforestQty = parseInt(document.getElementById("vanilla").value) || 0;
      // Total Calculation
      let total =
        (rainbowQty * prices.redvelvet) +
        (chocolateQty * prices.chocolate) +
        (redvelvetQty * prices.redvelvet) +
        (blackforestQty * prices.blackforest);
      // Display Result
      document.getElementById("totalPrice").innerText = "Rs. " + total;
      document.getElementById("billBox").style.display = "block";
    }
