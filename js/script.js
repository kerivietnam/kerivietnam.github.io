//Create slider for item Project 1
var splide = new Splide(".splideItem1", {
  autoplay: "play", //auto translate current slider
  gap: 50, //create space between slides
});

var bar = splide.root.querySelector(".my-carousel-progress-bar");
// Updates the bar width whenever the carousel moves:
splide.on("mounted move", function () {
  var end = splide.Components.Controller.getEnd() + 1;
  var rate = Math.min((splide.index + 1) / end, 1);
  bar.style.width = String(100 * rate) + "%";
});
//Render slider on screen
splide.mount();

//Create slider for item Project 2
var splide2 = new Splide(".splideItem2", {
  autoplay: "play", //auto translate current slider
  gap: 50, //create space between slides
});
// Updates the bar width whenever the carousel moves:
var bar2 = splide2.root.querySelector(".my-carousel-progress-bar-2");
splide2.on("mounted move", function () {
  var end = splide2.Components.Controller.getEnd() + 1;
  var rate = Math.min((splide2.index + 1) / end, 1);
  bar2.style.width = String(100 * rate) + "%";
});
splide2.mount(); //Render slider on screen

//

//Create tab toggle
let content = document.querySelectorAll("#pills-tab .nav-link");
let content2 = document.querySelectorAll("#pills-tab-2 .nav-link");

content.forEach((data) => {
  data.addEventListener("click", function (e) {
    let allContent = document.querySelectorAll(
      "#pills-tabContent.tab-content .tab-pane"
    );
    let id = data.getAttribute("id");
    allContent.forEach((item) => {
      if (item.getAttribute("aria-labelledby") == id) {
        item.classList.add("show");
        item.classList.add("active");
      } else {
        item.classList.remove("show");
        item.classList.remove("active");
      }
    });
  });
});
content2.forEach((data) => {
  data.addEventListener("click", function (e) {
    let allContent = document.querySelectorAll(
      "#pills-tabContent-2.tab-content .tab-pane"
    );
    let id = data.getAttribute("id");
    allContent.forEach((item) => {
      if (item.getAttribute("aria-labelledby") == id) {
        item.classList.add("show");
        item.classList.add("active");
      } else {
        item.classList.remove("show");
        item.classList.remove("active");
      }
    });
  });
});

//-----------------------------------------------------------------------
//Show tab slider
const getlengthId = document.querySelectorAll(".btn-nmhp-parent");
// const showTab1 = document.getElementById('#content--nmhp-card-faq-accordion--1');
const getContentTab = document.querySelectorAll(".default-ltr-cache-n5fvzt");

for (let i = 0; i < getlengthId.length; i++) {
  let getId = document.querySelector(`#button--nmhp-card-faq-accordion--${i}`);

  getId.addEventListener("click", function (event) {
    getContentTab.forEach((element) => {
      if (element.getAttribute("aria-labelledby") == getId.getAttribute("id")) {
        element.classList.toggle("active");
      }
    });
  });
}

const softwareAccordion = document.querySelector(
  "#content--nmhp-card-faq-accordion--1"
);
if (softwareAccordion && !softwareAccordion.querySelector(".ai-agent-section")) {
  const aiSection = document.createElement("div");
  aiSection.className = "ai-agent-section";
  aiSection.innerHTML = `
    <strong>2.3. TRÍ TUỆ NHÂN TẠO AI – AI AGENT – TỰ ĐỘNG HÓA</strong>
    <p>Keri nghiên cứu, phát triển và tích hợp trí tuệ nhân tạo (AI), AI Agent và các giải pháp tự động hóa vào phần mềm, website, ứng dụng và hệ thống quản lý doanh nghiệp.</p>
    <p>Mục tiêu là giúp doanh nghiệp ứng dụng AI vào công việc thực tế, giảm thao tác thủ công, tối ưu quy trình và nâng cao hiệu quả hoạt động.</p>
    <img src="./image/AI-Agent-Automation.png" alt="Trí tuệ nhân tạo AI, AI Agent và tự động hóa quy trình">
    <h4>A. PHÁT TRIỂN VÀ TÍCH HỢP TRÍ TUỆ NHÂN TẠO AI</h4>
    <ul>
      <li>Tích hợp ChatGPT, Gemini và các mô hình AI vào phần mềm, Website, Web App và ứng dụng di động.</li>
      <li>Xây dựng AI Chatbot tư vấn, giải đáp và chăm sóc khách hàng tự động 24/7.</li>
      <li>AI đọc, phân tích, xử lý và trích xuất dữ liệu từ PDF, Word, Excel, hình ảnh và tài liệu.</li>
      <li>AI tìm kiếm, tra cứu thông tin trong dữ liệu nội bộ doanh nghiệp.</li>
      <li>AI phân tích dữ liệu kinh doanh, sản xuất và hỗ trợ ra quyết định.</li>
      <li>AI nhận dạng hình ảnh, khuôn mặt, giọng nói và văn bản.</li>
      <li>AI dịch thuật, tóm tắt, phân loại và tạo nội dung.</li>
      <li>Xây dựng trợ lý AI chuyên biệt theo từng lĩnh vực và nghiệp vụ.</li>
    </ul>
    <h4>B. PHÁT TRIỂN AI AGENT – TRỢ LÝ AI CÓ KHẢ NĂNG THỰC HIỆN CÔNG VIỆC</h4>
    <p>Phát triển các AI Agent có khả năng tiếp nhận yêu cầu, phân tích, lập kế hoạch, sử dụng công cụ và thực hiện nhiệm vụ theo quy trình, quyền hạn được doanh nghiệp thiết lập.</p>
    <ul>
      <li>AI Agent hỗ trợ điều hành và quản lý doanh nghiệp.</li>
      <li>AI Agent hỗ trợ kinh doanh, bán hàng và chăm sóc khách hàng.</li>
      <li>AI Agent tiếp nhận, phân loại và xử lý yêu cầu khách hàng.</li>
      <li>AI Agent tra cứu sản phẩm, giá bán và tình trạng tồn kho.</li>
      <li>AI Agent hỗ trợ quản lý nhân sự, tuyển dụng và hồ sơ.</li>
      <li>AI Agent hỗ trợ kế toán, chứng từ và tổng hợp báo cáo.</li>
      <li>AI Agent hỗ trợ quản lý sản xuất và theo dõi tiến độ.</li>
      <li>Xây dựng hệ thống nhiều AI Agent phối hợp thực hiện công việc giữa các phòng ban.</li>
      <li>AI Agent kết nối với phần mềm, cơ sở dữ liệu, API và các hệ thống nghiệp vụ để thực hiện công việc được phân quyền.</li>
    </ul>
    <h4>C. TỰ ĐỘNG HÓA QUY TRÌNH – WORKFLOW AUTOMATION</h4>
    <p>Xây dựng các hệ thống tự động hóa quy trình làm việc, giúp thay thế thao tác thủ công lặp lại trong doanh nghiệp.</p>
    <ul>
      <li>Tự động hóa quy trình làm việc giữa các phòng ban.</li>
      <li>Tự động nhập liệu, xử lý dữ liệu và tổng hợp báo cáo.</li>
      <li>Tự động hóa thao tác trên Windows, Website và trình duyệt Chrome.</li>
      <li>Xây dựng Robot phần mềm thực hiện công việc theo kịch bản.</li>
      <li>Tự động tiếp nhận, luân chuyển và xử lý hồ sơ, chứng từ.</li>
      <li>Tự động gửi Email, thông báo và nhắc lịch công việc.</li>
      <li>Tự động đồng bộ dữ liệu giữa nhiều phần mềm và hệ thống.</li>
      <li>Tự động theo dõi đơn hàng, công nợ, tiến độ và cảnh báo bất thường.</li>
      <li>Kết hợp AI và AI Agent để xây dựng quy trình tự động hóa thông minh.</li>
    </ul>
    <h4>D. TỰ ĐỘNG HÓA BÁN HÀNG VÀ CHĂM SÓC KHÁCH HÀNG ĐA NỀN TẢNG</h4>
    <ul>
      <li>Tự động tiếp nhận và trả lời tin nhắn trên Facebook, Zalo, Website và các nền tảng được hỗ trợ.</li>
      <li>Tự động trả lời bình luận, tư vấn sản phẩm và dịch vụ.</li>
      <li>Tự động phân loại và ghi nhận thông tin khách hàng tiềm năng.</li>
      <li>Tự động cập nhật thông tin vào hệ thống CRM.</li>
      <li>Tự động tạo đơn hàng và chuyển yêu cầu đến nhân viên phụ trách.</li>
      <li>Tự động chăm sóc khách hàng theo kịch bản hoặc bằng AI.</li>
      <li>Tự động gửi thông báo, chương trình khuyến mãi và nhắc lịch.</li>
      <li>Xây dựng hệ thống quản lý hội thoại tập trung trên nhiều nền tảng.</li>
      <li>Tích hợp AI Chatbot và AI Agent hỗ trợ khách hàng liên tục 24/7.</li>
    </ul>
    <h4>E. XÂY DỰNG HỆ THỐNG AI THEO YÊU CẦU RIÊNG</h4>
    <ul>
      <li>Xây dựng trợ lý AI riêng cho từng doanh nghiệp.</li>
      <li>Phát triển mô hình AI phục vụ nghiệp vụ chuyên biệt.</li>
      <li>Tùy chỉnh và tích hợp mô hình AI theo dữ liệu được phép sử dụng.</li>
      <li>Kết nối AI với hệ thống ERP, CRM, DMS và các phần mềm hiện có.</li>
      <li>Xây dựng hệ thống AI nội bộ, quản lý và phân quyền truy cập dữ liệu.</li>
      <li>Phát triển nền tảng AI có khả năng mở rộng và nâng cấp theo nhu cầu.</li>
    </ul>`;
  softwareAccordion.appendChild(aiSection);
}
const softwareSubsectionContainer = softwareAccordion
  ? softwareAccordion.querySelector(":scope > span")
  : null;

if (
  softwareSubsectionContainer &&
  !softwareSubsectionContainer.querySelector(".software-subsections")
) {
  const directLists = Array.from(
    softwareSubsectionContainer.querySelectorAll(":scope > ul")
  );
  const aiSection = softwareSubsectionContainer.querySelector(
    ":scope > .ai-agent-section"
  );

  if (directLists.length >= 2) {
    const subsections = document.createElement("div");
    subsections.className = "software-subsections";

    [
      { title: "2.1. Viết ứng dụng đa nền tảng", content: directLists[0] },
      { title: "2.2. Lĩnh vực", content: directLists[1] },
    ].forEach(({ title, content }) => {
      const details = document.createElement("details");
      details.className = "software-subsection";
      const summary = document.createElement("summary");
      summary.textContent = title;
      details.appendChild(summary);
      details.appendChild(content.cloneNode(true));
      subsections.appendChild(details);
    });

    if (aiSection) {
      const aiDetails = document.createElement("details");
      aiDetails.className = "software-subsection";
      const aiSummary = document.createElement("summary");
      aiSummary.textContent =
        "2.3. TRÍ TUỆ NHÂN TẠO AI – AI AGENT – TỰ ĐỘNG HÓA";
      aiDetails.appendChild(aiSummary);

      const aiContent = aiSection.cloneNode(true);
      aiContent.querySelectorAll(":scope > strong").forEach((item) => item.remove());
      aiDetails.appendChild(aiContent);
      subsections.appendChild(aiDetails);
    }

    softwareSubsectionContainer.innerHTML = "";
    softwareSubsectionContainer.appendChild(subsections);

    subsections
      .querySelectorAll(".software-subsection")
      .forEach((details) => {
        details.addEventListener("toggle", () => {
          if (details.open) {
            subsections
              .querySelectorAll(".software-subsection")
              .forEach((other) => {
                if (other !== details) {
                  other.open = false;
                }
              });
          }
        });
      });
  }
}
//--------------------------------------------------------------//
//--------------------------Video show--------------------------//
// $(document).ready(function() {
//     $('.youtube, .popup-vimeo, .popup-gmaps').magnificPopup({
//         disableOn: 700,
//         type: 'iframe',
//         mainClass: 'mfp-fade',
//         removalDelay: 160,
//         preloader: false,

//         fixedContentPos: false
//     });
// });

const allPopupVideo = document.querySelectorAll(".tab-content .tab-pane a");
const popupAddCart = document.getElementById("popupAddCart");
if (allPopupVideo && popupAddCart) {
  allPopupVideo.forEach((item) => {
    if (item.dataset.target == "#popupAddCart") {
      item.onclick = (event) => {
        event.preventDefault();
        // modal.style.display = "block";
        var video = item.querySelector("video source");
        if (video) {
          var src = video.getAttribute("src");
          var popupSrc = popupAddCart.querySelector("video source");
          var videoPopup = popupAddCart.querySelector("video");

          popupSrc.setAttribute("src", src);
          videoPopup.load();
          videoPopup.play();
        }
      };
    }
  });
}

//--------------------------------------------------------//
let slider = document.querySelectorAll(".splide__slide .tab-content video");
let header = document.querySelector(".default-ltr-cache-nuk28u");
const bodyWeb = document.querySelector("body");

let offset = window.pageYOffset;
var prevScroll = window.pageYOffset;

window.addEventListener("scroll", function (event) {
  slider.forEach((item) => {
    let rect = item.getBoundingClientRect();

    if (
      rect.top.toFixed() - this.window.innerHeight > -this.window.innerHeight &&
      rect.top.toFixed() < this.window.innerHeight - 300
    ) {
      item.controls = true;
      item.play();
    } else {
      item.controls = false;
      item.pause();
    }
  });

  // let rectHeader = bodyWeb.getBoundingClientRect();
  // if(rectHeader.top.toFixed() < 0){
  //     header.classList.add('sticky')
  // }else{
  //     header.classList.remove('sticky')
  // }

  offset = window.pageYOffset;
  offset > 0
    ? header.classList.add("sticky")
    : header.classList.remove("sticky");
  var currentScroll = window.pageYOffset;
  if (prevScroll > currentScroll) {
    header.style.top = "0";
    offset > 0
      ? header.classList.add("sticky")
      : header.classList.remove("sticky");
  } else {
    header.style.top = "-90px";
  }
  prevScroll = currentScroll;
});
window.addEventListener("load", function () {
  let rectHeader = bodyWeb.getBoundingClientRect();
  if (rectHeader.top.toFixed() < 0) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
});

function showVideo(x) {
  // Lấy ra tất cả các phần tử có class "image_1"
  var images = document.getElementsByClassName("image_1");

  // Duyệt qua từng phần tử và ẩn nút play, hiển thị video overlay cho phần tử được nhấn
  for (let i = 0; i < images.length; i++) {
    // Nếu là phần tử được nhấn (x là số thứ tự của phần tử bắt đầu từ 0)
    if (i === x) {
      var hotMask = images[i].parentNode.querySelector(".hot-mask");
      if (hotMask) {
        hotMask.style.opacity = 0;
      }
      // Tìm video overlay của phần tử được nhấn và hiển thị (phần tử có class default-ltr-cache-bjn8wh)
      var videoOverlay = images[i].parentNode.querySelector(".video-overlay");
      videoOverlay.style.display = "block";
      images[i].style.display = "none";
      var imageToRemove = images[i].parentNode.querySelector(".image_software");
      if (imageToRemove) {
        imageToRemove.remove();
      }
    }
  }
}
function showVideo_1(x) {
  // Lấy ra tất cả các phần tử có class "image_1"
  var images = document.getElementsByClassName("image_1");
  // Duyệt qua từng phần tử và ẩn nút play, hiển thị video overlay cho phần tử được nhấn
  for (let i = 0; i < images.length; i++) {
    // Nếu là phần tử được nhấn (x là số thứ tự của phần tử bắt đầu từ 1)
    if (i + 1 === x) {
      // Tìm video overlay của phần tử được nhấn và hiển thị (phần tử có class default-ltr-cache-bjn8wh)
      var videoOverlay = images[i].parentNode.nextElementSibling;
      videoOverlay.style.display = "block";
      images[i].style.display = "none";
      var imageToRemove = images[i].parentNode.querySelector(".image_software");
      if (imageToRemove) {
        imageToRemove.remove();
      }
    }
  }
}
