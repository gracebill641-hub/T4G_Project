// ===============================
// DATAMAKOLA JAVASCRIPT
// ===============================


// ===============================
// 1. WHATSAPP CHANNEL BUTTON
// ===============================

let joinButton = document.getElementById("join-channel-btn");

if (joinButton) {
  joinButton.addEventListener("click", function() {
    window.open("https://whatsapp.com/channel/0029VbDvqRA3bbV0gBOrKt0C", "_blank");
  });
}


// ===============================
// 2. SIGN UP
// ===============================

const signupForm = document.querySelector(".auth-form");

if (
  signupForm &&
  document.getElementById("signup-name") &&
  document.getElementById("signup-email")
) {
  signupForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("signup-name").value.trim();
    const email = document.getElementById("signup-email").value.trim();
    const phone = document.getElementById("signup-phone").value.trim();
    const password = document.getElementById("signup-password").value;

    if (name === "" || email === "" || phone === "" || password === "") {
      alert("Please fill in all fields.");
      return;
    }

    if (!validateGhanaNumber(phone)) {
      alert("Please enter a valid Ghanaian phone number.");
      return;
    }

    const user = {
      name: name,
      email: email,
      phone: phone,
      password: password
    };

    localStorage.setItem("datamakolaUser", JSON.stringify(user));

    alert("Account created successfully!");

    window.location.href = "login.html";
  });
}


// ===============================
// 3. LOGIN
// ===============================

const loginForm = document.querySelector(".auth-form");

if (
  loginForm &&
  document.getElementById("login-email") &&
  document.getElementById("login-password")
) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;

    const savedUser = JSON.parse(
      localStorage.getItem("datamakolaUser")
    );

    if (!savedUser) {
      alert("No account found. Please create an account first.");
      return;
    }

    if (
      email === savedUser.email &&
      password === savedUser.password
    ) {
      localStorage.setItem("datamakolaLoggedIn", "true");

      alert("Login successful!");

      window.location.href = "dashboard.html";
    } else {
      alert("Incorrect email or password.");
    }
  });
}


// ===============================
// 4. PHONE NUMBER VALIDATION
// ===============================

function validateGhanaNumber(phone) {

  // Remove spaces, hyphens and brackets
  const cleanedNumber = phone.replace(/[\s\-()]/g, "");

  // Ghana local format: 0XXXXXXXXX
  // Ghana international format: +233XXXXXXXXX
  const ghanaNumberPattern = /^(0\d{9}|\+233\d{9})$/;

  return ghanaNumberPattern.test(cleanedNumber);
}


// ===============================
// 5. DETECT NETWORK
// ===============================

function detectNetwork(phone) {

  const cleanedNumber = phone
    .replace(/\s/g, "")
    .replace(/^\+233/, "0");

  const prefix = cleanedNumber.substring(0, 3);

  const networks = {
    MTN: [
      "024", "025", "053", "054",
      "055", "059"
    ],

    Telecel: [
      "020", "050"
    ],

    AirtelTigo: [
      "026", "027", "056",
      "057"
    ]
  };

  for (const network in networks) {

    if (networks[network].includes(prefix)) {
      return network;
    }

  }

  return "Unknown";
}


// ===============================
// 6. ORDER MODAL
// ===============================

const orderButtons = document.querySelectorAll(".buy-bundle-btn, .order-btn");

if (orderButtons.length > 0) {

  createOrderModal();

  orderButtons.forEach(function (button) {

    button.addEventListener("click", function (event) {

      event.preventDefault();

      const card = button.closest(".card");

      const network = card.dataset.network;
      const packageSize =
        card.querySelector(".card-size").textContent;

      const price =
        card.querySelector(".card-price").textContent
          .replace("/ bundle", "")
          .trim();

      openOrderModal(
        network,
        packageSize,
        price
      );

    });

  });
}


// ===============================
// 7. CREATE ORDER MODAL
// ===============================

function createOrderModal() {

  const modal = document.createElement("div");

  modal.id = "order-modal";

  modal.innerHTML = `

    <div class="order-modal-content">

      <button id="close-order-modal" class="close-modal">
        &times;
      </button>

      <h2>Complete Your Order</h2>

      <p class="modal-description">
        Enter your details and verify the recipient number.
      </p>

      <form id="order-form">

        <label for="customer-name">
          Full Name
        </label>

        <input
          type="text"
          id="customer-name"
          placeholder="Your full name"
          required
        >

        <label for="customer-phone">
          Recipient Phone Number
        </label>

        <input
          type="tel"
          id="customer-phone"
          placeholder="024 XXX XXXX"
          required
        >

        <div class="selected-package">

          <p>
            <strong>Network:</strong>
            <span id="selected-network"></span>
          </p>

          <p>
            <strong>Package:</strong>
            <span id="selected-package"></span>
          </p>

          <p>
            <strong>Price:</strong>
            <span id="selected-price"></span>
          </p>

        </div>

        <button
          type="button"
          id="verify-number"
          class="verify-btn"
        >
          <i class="fa-solid fa-circle-check"></i>
          Verify Number
        </button>

        <div id="verification-message"></div>

        <button
          type="submit"
          class="btn-solid full"
          id="place-order-btn"
          disabled
        >
          Place Order
        </button>

      </form>

    </div>

  `;

  document.body.appendChild(modal);

  document
    .getElementById("close-order-modal")
    .addEventListener("click", closeOrderModal);

  document
    .getElementById("verify-number")
    .addEventListener("click", verifyOrderNumber);

  document
    .getElementById("order-form")
    .addEventListener("submit", placeOrder);

}


// ===============================
// 8. OPEN ORDER MODAL
// ===============================

function openOrderModal(network, packageSize, price) {

  document.getElementById("selected-network").textContent =
    network.toUpperCase();

  document.getElementById("selected-package").textContent =
    packageSize;

  document.getElementById("selected-price").textContent =
    price;

  document.getElementById("order-modal").classList.add("show");

}


// ===============================
// 9. CLOSE ORDER MODAL
// ===============================

function closeOrderModal() {

  document
    .getElementById("order-modal")
    .classList.remove("show");

}


// ===============================
// 10. VERIFY ORDER NUMBER
// ===============================

function verifyOrderNumber() {

  const phoneInput =
    document.getElementById("customer-phone");

  const phone = phoneInput.value.trim();

  const selectedNetwork =
    document.getElementById("selected-network")
      .textContent;

  const message =
    document.getElementById("verification-message");

  if (!validateGhanaNumber(phone)) {

    message.innerHTML = `
      <p class="verification-error">
        <i class="fa-solid fa-circle-xmark"></i>
        Invalid Ghanaian phone number.
      </p>
    `;

    return;
  }

  const detectedNetwork = detectNetwork(phone);

  if (
    detectedNetwork !== "Unknown" &&
    detectedNetwork.toUpperCase() !== selectedNetwork
  ) {

    message.innerHTML = `
      <p class="verification-error">
        <i class="fa-solid fa-triangle-exclamation"></i>
        This number appears to belong to
        ${detectedNetwork}, not ${selectedNetwork}.
      </p>
    `;

    return;
  }

  message.innerHTML = `
    <p class="verification-success">
      <i class="fa-solid fa-circle-check"></i>
      Number format verified successfully.
    </p>
  `;

  document.getElementById("place-order-btn").disabled = false;

}


// ===============================
// 11. PLACE ORDER
// ===============================

function placeOrder(event) {

  event.preventDefault();

  const name =
    document.getElementById("customer-name").value.trim();

  const phone =
    document.getElementById("customer-phone").value.trim();

  const network =
    document.getElementById("selected-network").textContent;

  const packageSize =
    document.getElementById("selected-package").textContent;

  const price =
    document.getElementById("selected-price").textContent;


  if (name === "" || phone === "") {

    alert("Please complete all fields.");

    return;
  }


  const newOrder = {

    id: Date.now(),

    customerName: name,

    phone: phone,

    network: network,

    package: packageSize,

    price: price,

    status: "Successful",

    date: new Date().toLocaleDateString()

  };


  let orders =
    JSON.parse(localStorage.getItem("datamakolaOrders")) || [];


  orders.push(newOrder);


  localStorage.setItem(
    "datamakolaOrders",
    JSON.stringify(orders)
  );


  alert("Order placed successfully!");

  closeOrderModal();

  window.location.href = "dashboard.html";

}


// ===============================
// 12. DASHBOARD
// ===============================

if (
  document.getElementById("dashboard-page") ||
  document.getElementById("customer-name")
) {

  loadDashboard();

}


// ===============================
// 13. LOAD DASHBOARD
// ===============================

function loadDashboard() {

  const user =
    JSON.parse(
      localStorage.getItem("datamakolaUser")
    );

  const orders =
    JSON.parse(
      localStorage.getItem("datamakolaOrders")
    ) || [];


  // User name

  const nameElements = [
    document.getElementById("dashboard-name"),
    document.getElementById("customer-name"),
    document.getElementById("profile-name")
  ].filter(Boolean);

  nameElements.forEach(function(element) {
    element.textContent = user ? user.name : "Customer";
  });

  if (user) {
    const emailElement = document.getElementById("profile-email");
    const phoneElement = document.getElementById("profile-phone");

    if (emailElement) emailElement.textContent = user.email;
    if (phoneElement) phoneElement.textContent = user.phone;
  }


  // Total orders

  document.getElementById("total-orders")
    .textContent = orders.length;


  // Total spent

  let totalSpent = 0;

  orders.forEach(function (order) {

    const price =
      parseFloat(
        order.price
          .replace("GH₵", "")
          .trim()
      );

    if (!isNaN(price)) {

      totalSpent += price;

    }

  });


  const spentElement = document.getElementById("total-spent");

  if (spentElement) {
    spentElement.textContent = "GH₵ " + totalSpent.toFixed(2);
  }


  // Total data

  let totalData = 0;

  orders.forEach(function (order) {

    const size =
      parseFloat(
        order.package
      );

    if (!isNaN(size)) {

      totalData += size;

    }

  });


  const dataElements = [
    document.getElementById("total-data"),
    document.getElementById("data-purchased")
  ].filter(Boolean);

  dataElements.forEach(function(element) {
    element.textContent = totalData.toFixed(1) + "GB";
  });

  const successfulOrders = orders.filter(function(order) {
    return order.status === "Successful";
  }).length;

  [
    document.getElementById("successful-orders"),
    document.getElementById("successful-count")
  ].filter(Boolean).forEach(function(element) {
    element.textContent = successfulOrders;
  });

  [
    document.getElementById("transaction-count"),
    document.getElementById("total-orders")
  ].filter(Boolean).forEach(function(element) {
    element.textContent = orders.length;
  });


  // Recent orders

  const orderList =
    document.getElementById("order-list");

  if (!orderList) {
    return;
  }

  orderList.innerHTML = "";


  if (orders.length === 0) {

    orderList.innerHTML = `
      <tr>
        <td colspan="6" class="empty-orders">
          No orders yet.
        </td>
      </tr>
    `;

    return;

  }


  orders
    .slice()
    .reverse()
    .forEach(function (order) {

      const row =
        document.createElement("tr");

      row.innerHTML = `

        <td>${order.date}</td>

        <td>${order.network}</td>

        <td>${order.package}</td>

        <td>${maskPhone(order.phone)}</td>

        <td>${order.price}</td>

        <td>
          <span class="status-success">
            ${order.status}
          </span>
        </td>

      `;

      orderList.appendChild(row);

    });

}


// ===============================
// 14. HIDE PART OF PHONE NUMBER
// ===============================

function maskPhone(phone) {

  const cleaned =
    phone.replace(/\s/g, "");

  if (cleaned.length < 7) {

    return cleaned;

  }

  return (
    cleaned.substring(0, 3) +
    "****" +
    cleaned.substring(cleaned.length - 3)
  );

}


// ===============================
// 15. LOGOUT
// ===============================

const logoutButton =
  document.getElementById("logout-btn");

if (logoutButton) {

  logoutButton.addEventListener(
    "click",
    function () {

      localStorage.removeItem(
        "datamakolaLoggedIn"
      );

      window.location.href = "login.html";

    }
  );

}



/* =========================
   DASHBOARD JAVASCRIPT
========================= */


/* Deposit */

const depositForm = document.getElementById("deposit-form");

if (depositForm) {

  depositForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const amount = Number(
      document.getElementById("deposit-amount").value
    );

    const paymentMethod =
      document.getElementById("payment-method").value;

    const momoNumber =
      document.getElementById("momo-number").value.trim();

    const message =
      document.getElementById("deposit-message");


    if (amount <= 0) {
      message.textContent = "Please enter a valid deposit amount.";
      message.style.color = "#E4002B";
      return;
    }


    if (paymentMethod === "") {
      message.textContent = "Please select a payment method.";
      message.style.color = "#E4002B";
      return;
    }


    if (!/^0\d{9}$/.test(momoNumber)) {
      message.textContent =
        "Please enter a valid 10-digit Ghanaian phone number.";

      message.style.color = "#E4002B";
      return;
    }


    message.textContent =
      "Deposit request received. Payment integration will be connected soon.";

    message.style.color = "#1F7A4D";

  });

}


/* Number verification */

const verifyForm =
  document.getElementById("verify-number-form");

if (verifyForm) {

  verifyForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const number =
      document.getElementById("recipient-number").value.trim();

    const result =
      document.getElementById("verification-result");


    if (!/^0\d{9}$/.test(number)) {

      result.textContent =
        "❌ Please enter a valid 10-digit Ghanaian phone number.";

      result.style.color = "#E4002B";

      return;
    }


    const prefix = number.substring(0, 3);

    let network = "Unknown";


    const mtnPrefixes = [
      "024",
      "054",
      "055",
      "059"
    ];

    const telecelPrefixes = [
      "020",
      "050"
    ];

    const airtelPrefixes = [
      "026",
      "056",
      "027",
      "057"
    ];


    if (mtnPrefixes.includes(prefix)) {

      network = "MTN";

    } else if (telecelPrefixes.includes(prefix)) {

      network = "Telecel";

    } else if (airtelPrefixes.includes(prefix)) {

      network = "AirtelTigo";

    }


    result.textContent =
      `✓ Number verified: ${number} — Network: ${network}`;

    result.style.color = "#1F7A4D";

  });

}


/* Buy Data */

const buyButtons =
  document.querySelectorAll(".buy-data-btn");


buyButtons.forEach(function(button) {

  button.addEventListener("click", function() {

    const network =
      button.dataset.network;

    const packageSize =
      button.dataset.package;

    const price =
      button.dataset.price;


    const number =
      prompt(
        `Buy ${packageSize} ${network} bundle for GH₵${price}\n\nEnter recipient phone number:`
      );


    if (number === null) {
      return;
    }


    if (!/^0\d{9}$/.test(number)) {

      alert(
        "Invalid phone number. Please enter a valid 10-digit number."
      );

      return;
    }


    alert(
      `Number verified!\n\n` +
      `Network: ${network}\n` +
      `Package: ${packageSize}\n` +
      `Price: GH₵${price}\n` +
      `Recipient: ${number}\n\n` +
      `Purchase is ready for backend/payment integration.`
    );

  });

});