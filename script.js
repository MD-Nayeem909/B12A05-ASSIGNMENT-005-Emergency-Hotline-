const cardContainer = document.getElementById("card-container");
const likeCount = document.getElementById("like-count");
const coin = document.getElementById("coin");
const copyNumber = document.getElementById("copy-number");
const callHistoryContainer = document.getElementById("call-history");
const clearHistoryBtn = document.getElementById("clear-history-btn");
const langTranslate = document.getElementById("language");
const headingTranslate = document.getElementById("heading");

function card(iconPath, cardTitle, cardCaption, emergencyNum, tag) {
  return `
        <div id="" class="bg-white shadow-md p-8 rounded-xl">
          <div class="flex justify-between items-center">
            <div class="h-[60px] w-[60px] bg-[#FFE3E2] rounded-2xl p-3">
              <img src=${iconPath} alt="" />
            </div>
            <div>
              <label class="swap">
                <!-- this hidden checkbox controls the state -->
                <input type="checkbox" onclick="toggleLike(this)" />

                <!-- like on icon -->
                <svg
                  id=""
                  class="swap-off fill-current text-[#5C5C5C]"
                  xmlns="http://www.w3.org/2000/svg"
                  width="38"
                  height="38"
                  viewBox="0 0 640 640"
                >
                  <path
                    d="M442.9 144C415.6 144 389.9 157.1 373.9 179.2L339.5 226.8C335 233 327.8 236.7 320.1 236.7C312.4 236.7 305.2 233 300.7 226.8L266.3 179.2C250.3 157.1 224.6 144 197.3 144C150.3 144 112.2 182.1 112.2 229.1C112.2 279 144.2 327.5 180.3 371.4C221.4 421.4 271.7 465.4 306.2 491.7C309.4 494.1 314.1 495.9 320.2 495.9C326.3 495.9 331 494.1 334.2 491.7C368.7 465.4 419 421.3 460.1 371.4C496.3 327.5 528.2 279 528.2 229.1C528.2 182.1 490.1 144 443.1 144zM335 151.1C360 116.5 400.2 96 442.9 96C516.4 96 576 155.6 576 229.1C576 297.7 533.1 358 496.9 401.9C452.8 455.5 399.6 502 363.1 529.8C350.8 539.2 335.6 543.9 320 543.9C304.4 543.9 289.2 539.2 276.9 529.8C240.4 502 187.2 455.5 143.1 402C106.9 358.1 64 297.7 64 229.1C64 155.6 123.6 96 197.1 96C239.8 96 280 116.5 305 151.1L320 171.8L335 151.1z"
                  />
                </svg>

                <!-- like off icon -->
                <svg
                  id=""
                  class="swap-on fill-current text-[#5C5C5C]"
                  xmlns="http://www.w3.org/2000/svg"
                  width="38"
                  height="38"
                  viewBox="0 0 640 640"
                >
                  <path
                    d="M305 151.1L320 171.8L335 151.1C360 116.5 400.2 96 442.9 96C516.4 96 576 155.6 576 229.1L576 231.7C576 343.9 436.1 474.2 363.1 529.9C350.7 539.3 335.5 544 320 544C304.5 544 289.2 539.4 276.9 529.9C203.9 474.2 64 343.9 64 231.7L64 229.1C64 155.6 123.6 96 197.1 96C239.8 96 280 116.5 305 151.1z"
                  />
                </svg>
              </label>
            </div>
          </div>
          <div class="mt-4">
            <h2 id="card-title" class="font-bold text-2xl">${cardTitle}</h2>
            <p class="roboto-font text-lg text-[#5C5C5C]">${cardCaption}</p>
          </div>
          <div class="flex flex-col items-start my-6">
            <span id="hotline-num" class="font-bold text-[32px]">${emergencyNum}</span>
            <span
              class="text-lg bg-[#F2F2F2] text-[#5C5C5C] py-2 px-4 rounded-3xl"
              >${tag}</span
            >
          </div>
          <div class="flex justify-between gap-3">
            <button
              onclick="hotlineCopyNumber(this)" id="" class="py-[10px] w-[50%] border-2 border-[#D4D6D5] rounded-lg sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl text-[#5C5C5C] hover:bg-slate-100 transition duration-150 ease-in-out"
            >
              <i class="fa-regular fa-copy"></i> Copy
            </button>
            <button
              id="" onclick="hotline(this)" class="text-white rounded-lg w-[50%] sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl bg-[#00A63E] hover:bg-[#36b665] transition duration-150 ease-in-out"
            >
              <i class="fa-solid fa-phone"></i> Call
            </button>
          </div>
        </div>
        `;
}

function cardInput(cardData) {
  let allCard = "";
  cardData.forEach((value) => {
    allCard += card(
      value.icon,
      value.title,
      value.caption,
      value.call,
      value.tag
    );
  });
  cardContainer.innerHTML = allCard;
}

// like and unlike toggle function
function toggleLike(e) {
  if (e.checked) {
    data.likes++;
  } else {
    data.likes--;
  }
  likeCount.innerText = data.likes;
}

// Emergency Copy button Function
function hotlineCopyNumber(e) {
  const cardContainer = e.parentElement.parentElement;
  const hotline = cardContainer.querySelector("#hotline-num").innerText;
  navigator.clipboard.writeText(hotline).then(() => {
    alert("Copied");
    data.copy++;
    copyNumber.innerText = data.copy;
  });
}

// Reduce Coin function
function hotline(e) {
  const cardContainer = e.parentElement.parentElement;
  const title = cardContainer.querySelector("#card-title").innerText;
  const hotline = cardContainer.querySelector("#hotline-num").innerText;
  if (data.coins < 20) {
    alert("আপনার পর্যাপ্ত পরিমাণ ব্যালেন্স নেই!");
    return;
  } else {
    data.coins = data.coins - 20;
    callHistory.push({
      title: title,
      call: hotline,
      date: new Date().toLocaleTimeString(),
    });

    alert(`
      Service name : ${title}
      Service number : ${hotline}
      `);
  }
  coin.innerText = data.coins;
  addCallHistory();
}

// Call History section function
function addCallHistory() {
  let allHistory = "";
  callHistory.forEach((value) => {
    allHistory += callHistoryTemplate(value.title, value.call, value.date);
  });
  callHistoryContainer.innerHTML = allHistory;
}

function callHistoryTemplate(title, number, date) {
  return `<div
            class="flex justify-between items-center rounded-lg p-4 bg-[#FAFAFA] shadow"
          >
            <div>
              <h4 class="text-lg">${title}</h4>
              <span class="text-lg text-[#5C5C5C]">${number}</span>
            </div>
            <span class="text-lg">${date}</span>
          </div>`;
}

clearHistoryBtn.addEventListener("click", function () {
  callHistory.length = 0;
  addCallHistory();
});

langTranslate.addEventListener("click", function (e) {
  if (langTranslate.checked) {
    cardInput(emergencyServiceEn);
    headingTranslate.innerText = "Emergency Service Directory";
  } else {
    cardInput(emergencyService);
    headingTranslate.innerText = "জরুরি সেবা ডিরেক্টরি";
  }
  console.log(langTranslate.checked);
});

cardInput(emergencyService);
addCallHistory();
