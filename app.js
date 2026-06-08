const prize = {
  title: "礼包价值4940元",
  price: "4,940",
};
const brandName = "安宁卡曼妍美容会所";

const services = [
  {
    name: "云雾胶原水光",
    desc: "一次",
    price: "980",
  },
  {
    name: "瓷肌断黑技术",
    desc: "一次",
    price: "1,980",
  },
  {
    name: "芯肌源颈部抗衰",
    desc: "一次",
    price: "1,980",
  },
];

const $ = (selector) => document.querySelector(selector);
const screens = [...document.querySelectorAll(".screen")];
const state = {
  voucher: "",
  form: {
    name: "",
    phone: "",
    address: "",
    remark: "",
  },
};

function showScreen(name) {
  screens.forEach((screen) => {
    screen.classList.toggle("is-active", screen.dataset.screen === name);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderServices() {
  document.querySelectorAll("[data-prize-title]").forEach((element) => {
    element.textContent = prize.title;
  });
  document.querySelectorAll("[data-prize-price]").forEach((element) => {
    element.textContent = `¥ ${prize.price}`;
  });
  const homeValue = document.querySelector("[data-prize-home-value]");
  if (homeValue) {
    homeValue.textContent = `✦ 价值 ¥${prize.price}`;
  }

  $("#resultServices").innerHTML = services
    .map(
      (item, index) => `
        <div class="service-row">
          <i>${String(index + 1).padStart(2, "0")}</i>
          <div>
            <strong>${item.name}</strong>
            <span>${item.desc}</span>
          </div>
          <b>¥ ${item.price}</b>
        </div>
      `
    )
    .join("");

  $("#voucherServices").innerHTML = services
    .map(
      (item, index) => `
        <div class="voucher-service">
          <span>${index + 1}. ${item.name}</span>
          <b>¥ ${item.price}</b>
        </div>
      `
    )
    .join("");
}

function updateCounts() {
  $("#nameCount").textContent = `${$("#nameInput").value.length}/20`;
  $("#addressCount").textContent = `${$("#addressInput").value.length}/60`;
  $("#remarkCount").textContent = `${$("#remarkInput").value.length}/100`;
}

function normalizePhone(value) {
  return value.replace(/\D/g, "").slice(0, 11);
}

function validateForm() {
  const name = $("#nameInput").value.trim();
  const phone = normalizePhone($("#phoneInput").value);
  const address = $("#addressInput").value.trim();

  if ($("#phoneInput").value !== phone) {
    $("#phoneInput").value = phone;
  }

  $("#submitBtn").disabled = !(name && phone.length === 11 && address);
  updateCounts();
}

function randomCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let value = "";
  for (let i = 0; i < 8; i += 1) {
    value += chars[Math.floor(Math.random() * chars.length)];
  }
  return value;
}

function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}.${month}.${day}`;
}

function maskName(name) {
  return `${name.slice(0, 1)}***`;
}

function maskPhone(phone) {
  return `${phone.slice(0, 3)}****${phone.slice(-4)}`;
}

function renderVoucher() {
  const today = new Date();
  const valid = new Date(today);
  valid.setDate(valid.getDate() + 90);

  state.voucher = randomCode();
  const dashed = `${state.voucher.slice(0, 4)}-${state.voucher.slice(4)}`;
  $("#voucherNo").textContent = `NO.${state.voucher}`;
  $("#redeemCode").textContent = dashed;
  $("#maskedName").textContent = maskName(state.form.name);
  $("#maskedPhone").textContent = maskPhone(state.form.phone);
  $("#voucherAddress").textContent = state.form.address;
  $("#issueDate").textContent = formatDate(today);
  $("#validDate").textContent = formatDate(valid);
}

function openRules() {
  $("#ruleSheet").hidden = false;
}

function closeRules() {
  $("#ruleSheet").hidden = true;
}

function makeVoucherCanvas() {
  const canvas = document.createElement("canvas");
  canvas.width = 900;
  canvas.height = 1280;
  const ctx = canvas.getContext("2d");
  const code = $("#redeemCode").textContent;

  ctx.fillStyle = "#fff7f5";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#d94c7a";
  ctx.fillRect(70, 80, 760, 130);
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 34px sans-serif";
  ctx.fillText(`${brandName} · 兑奖凭证`, 110, 140);
  ctx.font = "20px sans-serif";
  ctx.fillText(`NO.${state.voucher}`, 610, 140);

  ctx.fillStyle = "#2f2227";
  ctx.font = "bold 42px sans-serif";
  ctx.fillText(prize.title, 110, 285);
  ctx.fillStyle = "#d94c7a";
  ctx.font = "bold 52px sans-serif";
  ctx.fillText(`¥ ${prize.price}`, 110, 355);

  ctx.strokeStyle = "#ead1d7";
  ctx.lineWidth = 2;
  ctx.strokeRect(110, 420, 680, 240);
  ctx.fillStyle = "#2f2227";
  ctx.font = "28px sans-serif";
  services.forEach((item, index) => {
    const y = 480 + index * 60;
    ctx.fillText(`${index + 1}. ${item.name}`, 140, y);
    ctx.fillStyle = "#d94c7a";
    ctx.fillText(`¥ ${item.price}`, 640, y);
    ctx.fillStyle = "#2f2227";
  });

  ctx.fillStyle = "#8d737b";
  ctx.font = "22px sans-serif";
  ctx.fillText("兑奖码 · REDEEM CODE", 310, 735);
  ctx.strokeStyle = "#d94c7a";
  ctx.setLineDash([10, 8]);
  ctx.strokeRect(250, 760, 400, 95);
  ctx.setLineDash([]);
  ctx.fillStyle = "#c43167";
  ctx.font = "bold 48px sans-serif";
  ctx.fillText(code, 310, 823);

  ctx.fillStyle = "#2f2227";
  ctx.font = "26px sans-serif";
  const rows = [
    ["收货人", $("#maskedName").textContent],
    ["手机号", $("#maskedPhone").textContent],
    ["兑奖地址", state.form.address],
    ["有效期至", $("#validDate").textContent],
  ];
  rows.forEach((row, index) => {
    const y = 930 + index * 58;
    ctx.fillStyle = "#9a7b84";
    ctx.fillText(row[0], 130, y);
    ctx.fillStyle = "#2f2227";
    ctx.fillText(row[1], 330, y);
  });

  ctx.fillStyle = "#9a7b84";
  ctx.font = "22px sans-serif";
  ctx.fillText("凭兑奖码与手机号到门店核销，凭证有效期 90 天。", 130, 1190);
  return canvas;
}

function saveVoucher() {
  const link = document.createElement("a");
  link.download = `${brandName}兑奖凭证-${state.voucher}.png`;
  link.href = makeVoucherCanvas().toDataURL("image/png");
  link.click();
}

$("#startBtn").addEventListener("click", () => showScreen("open"));

$("#giftBtn").addEventListener("click", () => {
  const openScreen = document.querySelector(".screen-open");
  if (openScreen.classList.contains("is-unboxing")) {
    return;
  }
  openScreen.classList.add("is-unboxing");
  $("#openTitle").textContent = "为你精心准备…";
  $("#openSub").textContent = "UNBOXING";
  setTimeout(() => showScreen("result"), 3300);
});

$("#claimBtn").addEventListener("click", () => showScreen("form"));
$("#backToResult").addEventListener("click", () => showScreen("result"));

["nameInput", "phoneInput", "addressInput", "remarkInput"].forEach((id) => {
  $(`#${id}`).addEventListener("input", validateForm);
});

$("#submitBtn").addEventListener("click", () => {
  state.form = {
    name: $("#nameInput").value.trim(),
    phone: normalizePhone($("#phoneInput").value),
    address: $("#addressInput").value.trim(),
    remark: $("#remarkInput").value.trim(),
  };
  $("#confirmAddress").textContent = state.form.address;
  $("#confirmModal").hidden = false;
});

$("#editAddressBtn").addEventListener("click", () => {
  $("#confirmModal").hidden = true;
});

$("#confirmSubmitBtn").addEventListener("click", () => {
  $("#confirmModal").hidden = true;
  renderVoucher();
  showScreen("voucher");
});

$("#openRuleTop").addEventListener("click", openRules);
$("#openRuleBottom").addEventListener("click", openRules);
$("#closeRuleBtn").addEventListener("click", closeRules);
$("#ruleSheet").addEventListener("click", (event) => {
  if (event.target.id === "ruleSheet") {
    closeRules();
  }
});

$("#audioBtn").addEventListener("click", () => {
  const button = $("#audioBtn");
  button.classList.toggle("is-muted");
  button.textContent = button.classList.contains("is-muted") ? "♪" : "♫";
});

$("#saveBtn").addEventListener("click", saveVoucher);

renderServices();
validateForm();
