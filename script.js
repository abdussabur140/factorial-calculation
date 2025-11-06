
    function calculateFactorial() {
      let n = parseInt(document.getElementById("number").value);
      
      if (isNaN(n) || n < 1) {
        document.getElementById("result").innerHTML = "Please enter a valid number (≥ 1).";
        return;
      }

      let fact = 1;
      let output = "";

      for (let i = 1; i <= n; i++) {
        fact *= i;
        output += "Factorial of " + i + " is = " + fact + "<br>";
      }

      document.getElementById("result").innerHTML = output;
    }