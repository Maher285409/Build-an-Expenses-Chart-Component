fetch("data.json")
  .then((response) => response.json())
  .then((data) => {
    const barscontainer = document.querySelector(".bars");

    data.forEach((item) => {
      
      const barWrapper = document.createElement("div");
      barWrapper.classList.add("bar-wrapper");

      const amount = document.createElement("span");
      amount.classList.add("amount");
      amount.textContent = `$${item.amount}`;

      const bar = document.createElement("div");
      bar.classList.add("bar");

    //   console.log("amount:", item.amount);

      bar.style.height = `${item.amount * 4}px`;

    //   console.log("bar height:", bar.style.height);

      const day = document.createElement("p");
      day.textContent = item.day;


      bar.addEventListener("click", () => {
        amount.classList.toggle("show");
      });

      barWrapper.appendChild(amount);
      barWrapper.appendChild(bar);
      barWrapper.appendChild(day);
      barscontainer.appendChild(barWrapper);
    });
  });
