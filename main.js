        // 1 NUMBER TASK 

// const btn = document.getElementById("toggleBtn");
//     const body = document.body;

//     btn.addEventListener("click", function() {
//       body.classList.toggle("dark-mode");
//     });

            // 2 NUMBER TASK 

// const input = document.getElementById("nameInput");
// const Show = document.getElementById("Show");

// input.addEventListener("input", function(){
//     const name = input.value.trim();
//     if (name) {
//         Show.textContent = `Hello, ${name}!`;
//     }
//     else{
//         Show.textContent= "Hello!";
//     }
// });

        // 3 NUMBER TASK

// const images = [
//         "https://picsum.photos/id/1018/400/250",
//         "https://picsum.photos/id/1015/400/250",
//         "https://picsum.photos/id/1025/400/250",
//         "https://picsum.photos/id/1043/400/250"
// ]

// let currentIndex = 0;

// const galleryImage = document.getElementById("galleryImage");
// const prevBtn = document.getElementById("prevBtn");
// const  nextBtn = document.getElementById("nextBtn");

// nextBtn.addEventListener("click", function(){
//     currentIndex++;
//     if (currentIndex >= images.length) {
//         currentIndex = 0;
//     }
//     galleryImage.src = images[currentIndex];
// })

// prevBtn.addEventListener("click", function() {
//       currentIndex--;
//        if (currentIndex < 0) {
//         currentIndex = images.length - 1;
//        }
//           galleryImage.src = images[currentIndex];
// });

           // 4 NUMBER TASK

    // const form = document.getElementById("myForm");
    // const emailInput = document.getElementById("email");
    // const errorMsg = document.getElementById("errorMessage");

    //  form.addEventListener("submit", function(event) {
    //   event.preventDefault(); 
    //     const emailValue = emailInput.value.trim();

    //   if (emailValue === "") {
    //       errorMsg.textContent = "Email is required!";
    //   } else {
    //      errorMsg.textContent = "";
    //     alert("Form submitted successfully!");
    //   }
    // });


         // 5 NUMBER TASK


    // const commandBox = document.getElementById("commandBox");
    // const counter = document.getElementById("counter");
    // const maxlenght = 240;

    // commandBox.addEventListener("input", function(){
    //  const currentlength = commandBox.value.length;
    //   const remaining = maxlenght - currentlength;

    //   if (remaining >= 0) {
    //     counter.textContent = `${remaining} characters remaining`;
    //     counter.classList.remove("red")
    //   }
    //   else{
    //      counter.textContent = `${Math.abs(remaining)} characters over limit!`;
    //     counter.classList.add("red");
    //   }
    // })


     // 6 NUMBER TASK

//     const questions = document.querySelectorAll(".question");

// questions.forEach((question) => {
//   question.addEventListener("click", function() {
//     const openItem = document.querySelector(".faq-item.active");
    
//     if (openItem && openItem !== this.parentElement) {
//       openItem.classList.remove("active");
//     }

//     this.parentElement.classList.toggle("active");
//   });
// });

      //     // 7 NUMBER TASK
      //   const addButtons = document.querySelectorAll(".add-btn");
      // const cartCount = document.getElementById("cartCount");
      // let count = 0;

      // addButtons.forEach(button => {
      // button.addEventListener("click", () => {
      // count++;
      // cartCount.textContent = count;
      // });
      // });

      // 8 NUMBER TASK

       // 9 NUMBER TASK

    //    const todoItems = document.querySelectorAll("#todoList li");

    // todoItems.forEach(item => {
    //   item.addEventListener("dblclick", function() {
    //     const currentText = this.textContent;  
    //     const input = document.createElement("input"); 
    //     input.type = "text";
    //     input.value = currentText;
    //     input.className = "edit-input";

        
    //     this.textContent = "";
    //     this.appendChild(input);
    //     input.focus();

        
    //     input.addEventListener("keypress", function(e) {
    //       if (e.key === "Enter") {
    //         item.textContent = this.value;
    //       }
    //     });

        
    //     input.addEventListener("blur", function() {
    //       item.textContent = this.value;
    //     });
    //   });
    // });

    // 10 NUMBER TASK
    // const form = document.getElementById("loginForm");
    // const password = document.getElementById("password");
    // const errorMsg = document.getElementById("errorMsg");
    // const successMsg = document.getElementById("successMsg");

    // form.addEventListener("submit", function(event) {
    //   event.preventDefault();
    //   errorMsg.textContent = "";
    //   successMsg.textContent = "";
    //   if (password.value.length < 8) {
    //     errorMsg.textContent = "Password must be at least 8 characters long!";
    //   } else {
    //     successMsg.textContent = "Login Successful!";
    //   }
    // });


    //  11 NUMBER TASK
    // const commentInput = document.getElementById("commentInput");
    // const postBtn = document.getElementById("postBtn");
    // const commentList = document.getElementById("commentList");
    // const errorMsg = document.getElementById("errorMsg");

    
    // postBtn.addEventListener("click", function() {
    //   const text = commentInput.value.trim();

      
    //   if (text === "") {
    //     errorMsg.textContent = "Please write something before posting!";
    //     return;
    //   }

    //   errorMsg.textContent = ""; 

      
    //   const newComment = document.createElement("div");
    //   newComment.classList.add("comment");

    
    //   const time = new Date().toLocaleString();
    //   newComment.innerHTML = `
    //     <p>${text}</p>
    //     <div class="time">Posted at: ${time}</div>
    //     <button class="delete-btn">Delete</button>
    //   `;
    //   commentList.prepend(newComment);     
    //   commentInput.value = "";    
    //   const deleteBtn = newComment.querySelector(".delete-btn");
    //   deleteBtn.addEventListener("click", function() {
    //     newComment.remove();
    //   });
    // });

        //  12 NUMBER TASK

        // const removeButtons = document.querySelectorAll(".remove-btn");

        // removeButtons.forEach(function(btn){
        //   btn.addEventListener("click", function(){
        //     const li = btn.parentElement;
        //     li.remove();
        //   });
        // });

       //  13 NUMBER TASK

//        const stars = document.querySelectorAll(".star");

// stars.forEach((star) => {
//     star.addEventListener("click", function() {
//         const rating = parseInt(star.getAttribute("data-value"));

        
//         stars.forEach((s) => s.classList.remove("gold"));

       
//         for (let i = 0; i < rating; i++) {
//             stars[i].classList.add("gold");
//         }
//     });
// });

    //  14 NUMBER TASK

//     const addBtn = document.getElementById("add-expense-btn");
// const tableBody = document.querySelector("#expense-table tbody");

// addBtn.addEventListener("click", function() {
//     // নতুন row তৈরি
//     const newRow = document.createElement("tr");

//     // Date input
//     const dateCell = document.createElement("td");
//     const dateInput = document.createElement("input");
//     dateInput.type = "date";
//     dateCell.appendChild(dateInput);
//     newRow.appendChild(dateCell);

//     // Description input
//     const descCell = document.createElement("td");
//     const descInput = document.createElement("input");
//     descInput.type = "text";
//     descInput.placeholder = "Description";
//     descCell.appendChild(descInput);
//     newRow.appendChild(descCell);

//     // Amount input
//     const amountCell = document.createElement("td");
//     const amountInput = document.createElement("input");
//     amountInput.type = "number";
//     amountInput.placeholder = "Amount";
//     amountCell.appendChild(amountInput);
//     newRow.appendChild(amountCell);

//     // Remove button
//     const actionCell = document.createElement("td");
//     const removeBtn = document.createElement("button");
//     removeBtn.innerText = "Remove";
//     removeBtn.classList.add("remove-btn");
//     removeBtn.addEventListener("click", function() {
//         newRow.remove(); // row remove করা
//     });
//     actionCell.appendChild(removeBtn);
//     newRow.appendChild(actionCell);

//     // নতুন row table body তে add করা
//     tableBody.appendChild(newRow);
// });
     

        // 14 NUMBER TASK 

//         const tagContainer = document.getElementById("tag-container");
// const input = document.getElementById("tag-input");

// input.addEventListener("keypress", function(e) {
//   if (e.key === "Enter" && input.value.trim() !== "") {
//     e.preventDefault(); 
//     createTag(input.value.trim());
//     input.value = ""; 
//   }
// });

// function createTag(text) {
//   const tag = document.createElement("div");
//   tag.classList.add("tag");
//   tag.innerHTML = `${text} <span>&times;</span>`;


//   tag.querySelector("span").addEventListener("click", function() {
//     tag.remove();
//   });

//   tagContainer.insertBefore(tag, input);
// }

//     16  NUMBER TASK 

// const links = document.querySelectorAll(".nav-link");

// links.forEach(link => {
//   link.addEventListener("click", function() {
    
//     document.querySelector(".active")?.classList.remove("active");

    
//     this.classList.add("active");
//   });
// });



//     17 NUMBER TASK 

// const progressBar = document.getElementById("progress-bar");
// const progressText = document.getElementById("progress-text");
// const button = document.getElementById("complete-btn");

// let progress = 0;

// button.addEventListener("click", () => {
//   if (progress < 100) {
//     progress += 10;
//     progressBar.style.width = progress + "%";
//     progressText.textContent = `Progress: ${progress}%`;
//   } else {
//     alert("Course Completed!");
//   }
// });


//    18 NUMBER TASK

// const passwordInput = document.getElementById("password");
// const toggleIcon = document.getElementById("toggleIcon");

// toggleIcon.addEventListener("click", () => {
//   if (passwordInput.type === "password") {
//     passwordInput.type = "text";
//     toggleIcon.innerHTML = '<i class="fa-solid fa-eye"></i>'; 
//   } else {
//     passwordInput.type = "password";
//     toggleIcon.innerHTML = '<i class="fa-solid fa-eye-slash"></i>';
//   }
// });


// 20 NUMBER TASK

// const sendBtn = document.getElementById("sendBtn");
// const banner = document.getElementById("messageBanner");

// sendBtn.addEventListener("click", () => {

//   banner.classList.add("show");
 
//   setTimeout(() => {
//     banner.classList.remove("show");
//   }, 3000);
// });

// 21 NUMBER TASK

// const searchBox = document.getElementById("searchBox");
// const contactList = document.getElementById("contactList");
// const contacts = contactList.getElementsByTagName("li");

// searchBox.addEventListener("keyup", function() {
//   const filter = searchBox.value.toLowerCase();

//   for (let i = 0; i < contacts.length; i++) {
//     const name = contacts[i].textContent.toLowerCase();
//     if (name.includes(filter)) {
//       contacts[i].style.display = "";   
//     } else {
//       contacts[i].style.display = "none"; 
//     }
//   }
// });

// 22 NUMBER TASK

// const selectAll = document.getElementById("selectAll");
// const emails = document.querySelectorAll(".email");

// selectAll.addEventListener("change", function() {
//   emails.forEach(email => {
//     email.checked = selectAll.checked;
//   });
// });

// emails.forEach(email => {
//   email.addEventListener("change", function() {

//         const allChecked = Array.from(emails).every(e => e.checked);
//     selectAll.checked = allChecked;
//   });
// });

// 23 NUMBER TASK

// const pizzaForm = document.getElementById("pizzaForm");
// const priceDisplay = document.getElementById("priceDisplay");


// pizzaForm.addEventListener("change", (e) => {
//   const selectedSize = e.target.value;

//   if (selectedSize === "Large") {
//     priceDisplay.textContent = "Price: $15.99";
//   } else if (selectedSize === "Medium") {
//     priceDisplay.textContent = "Price: $12.99";
//   } else if (selectedSize === "Small") {
//     priceDisplay.textContent = "Price: $9.99";
//   }
// });

// 24 NUMBER TASK

// const slider = document.getElementById("volumeSlider");
// const volumeValue = document.getElementById("volumeValue");

// slider.addEventListener("input", () => {
//          volumeValue.textContent = slider.value;
// });


// 25 NUMBER TASK


// const form = document.getElementById("multiStepForm");
// const steps = document.querySelectorAll(".form-step");
// let currentStep = 0;

// function showStep(step) {
//   steps.forEach((s, i) => {
//     s.classList.toggle("active", i === step);
//   });
// }

// form.addEventListener("click", (e) => {
//   if (e.target.classList.contains("next-btn")) {
//     if (currentStep < steps.length - 1) {
//       currentStep++;
//       showStep(currentStep);
//     }
//   } else if (e.target.classList.contains("prev-btn")) {
//     if (currentStep > 0) {
//       currentStep--;
//       showStep(currentStep);
//     }
//   }
// });


// showStep(currentStep);

// form.addEventListener("submit", (e) => {
//   e.preventDefault();
//   alert("Form submitted successfully! 🎉");
// });


// 26 NUMBER TASK

// const modal = document.getElementById("modal");
// const openBtn = document.getElementById("openModalBtn");
// const closeBtn = document.getElementById("closeModal");


// openBtn.addEventListener("click", () => {
//   modal.style.display = "flex";
// });


// closeBtn.addEventListener("click", () => {
//   modal.style.display = "none";
// });


// modal.addEventListener("click", (e) => {
//   if (e.target === modal) {
//     modal.style.display = "none";
//   }
// });

// 27 NUMBER TASK


//  const taskList = document.getElementById('tasks');

    
//     taskList.addEventListener('click', (e) => {
//       const btn = e.target.closest('button');
//       if (!btn) return; 

//       const li = btn.closest('li');
//       if (!li) return;

//       if (btn.classList.contains('up')) {
//         moveUp(li);
//       } else if (btn.classList.contains('down')) {
//         moveDown(li);
//       }
//       updateButtonsState();
//     });

    
//     function moveUp(li) {
//       const prev = li.previousElementSibling;
//       if (prev) {
//         taskList.insertBefore(li, prev); 
//       }
//     }

    
//     function moveDown(li) {
//       const next = li.nextElementSibling;
//       if (next) {
//         taskList.insertBefore(next, li); 
//       }
//     }

//     function updateButtonsState() {
//       const items = taskList.querySelectorAll('li');
//       items.forEach((item, idx) => {
//         const upBtn = item.querySelector('.btn.up');
//         const downBtn = item.querySelector('.btn.down');

//         upBtn.disabled = (idx === 0);               
//         downBtn.disabled = (idx === items.length-1); 
//       });
//     }

    
//     updateButtonsState();

    // 28 NUMBER TASk

//      const tabLinks = document.querySelectorAll('.tab-link');
//     const tabContents = document.querySelectorAll('.tab-content');

//     tabLinks.forEach(link => {
//       link.addEventListener('click', () => {
//         // Remove 'active' class from all
//         tabLinks.forEach(btn => btn.classList.remove('active'));
//         tabContents.forEach(content => content.classList.remove('active'));

//         // Add 'active' to clicked button + corresponding tab content
//         link.classList.add('active');
//         document.getElementById(link.dataset.tab).classList.add('active');
//       });
//     });


         // 29 NUMBER TASk
//           const copyBtn = document.getElementById("copyBtn");
//     const codeBox = document.getElementById("codeBox");

//     copyBtn.addEventListener("click", () => {
      
//       const textToCopy = codeBox.innerText;
//       navigator.clipboard.writeText(textToCopy);

      
//       copyBtn.innerText = "Copied!";

      
//       setTimeout(() => {
//         copyBtn.innerText = "Copy Code";
//       }, 2000);
//     });


//    30 NUMBER TASK 
// const postContainer = document.getElementById("postContainer");
// const loader = document.getElementById("loader");

// let postCount = 0;


// function createPosts(num) {
//   for (let i = 0; i < num; i++) {
//     postCount++;
//     const post = document.createElement("div");
//     post.classList.add("post");
//     post.innerHTML = `
//       <h3>Post #${postCount}</h3>
//       <p>This is a sample post content for number ${postCount}. Keep scrolling for more posts!</p>
//     `;
//     postContainer.appendChild(post);
//   }
// }


// createPosts(5);


// window.addEventListener("scroll", () => {
  
//   if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 10) {
//     loader.style.display = "block";

    
//     setTimeout(() => {
//       loader.style.display = "none"; 
//       createPosts(5); 
//     }, 1500);
//   }
// });


// 31 NUMBER TASK 
//   const quantitySelect = document.getElementById("quantity");
//     const totalPriceEl = document.getElementById("totalPrice");
//     const productRadios = document.querySelectorAll('input[name="product"]');

//     let selectedPrice = 0;

//     productRadios.forEach(radio => {
//       radio.addEventListener("change", () => {
//         selectedPrice = parseInt(radio.value);
//         updateTotal();
//       });
//     });

    
//     quantitySelect.addEventListener("change", () => {
//       updateTotal();
//     });

  
//     function updateTotal() {
//       const quantity = parseInt(quantitySelect.value);
//       const total = selectedPrice * quantity;
//       totalPriceEl.textContent = `Total: $${total || 0}`;
//     }

// 32 NUMBER TASK 
//   const celsiusInput = document.getElementById("celsius");
//     const fahrenheitInput = document.getElementById("fahrenheit");

//     // Celsius → Fahrenheit
//     celsiusInput.addEventListener("input", () => {
//       const c = parseFloat(celsiusInput.value);
//       if (!isNaN(c)) {
//         fahrenheitInput.value = (c * 9/5 + 32).toFixed(2);
//       } else {
//         fahrenheitInput.value = "";
//       }
//     });

//     // Fahrenheit → Celsius
//     fahrenheitInput.addEventListener("input", () => {
//       const f = parseFloat(fahrenheitInput.value);
//       if (!isNaN(f)) {
//         celsiusInput.value = ((f - 32) * 5/9).toFixed(2);
//       } else {
//         celsiusInput.value = "";
//       }
//     });

        // 33 NUMBER TASK 

         const countdownEl = document.getElementById("countdownTimer");

    let timeLeft = 3600;

    function formatTime(seconds) {
      const hrs = Math.floor(seconds / 3600);
      const mins = Math.floor((seconds % 3600) / 60);
      const secs = seconds % 60;
      return `${String(hrs).padStart(2,'0')}:${String(mins).padStart(2,'0')}:${String(secs).padStart(2,'0')}`;
    }

    // Initial display
    countdownEl.textContent = formatTime(timeLeft);

    // Countdown function
    const timerInterval = setInterval(() => {
      timeLeft--;
      countdownEl.textContent = formatTime(timeLeft);

      if (timeLeft <= 0) {
        clearInterval(timerInterval);
        countdownEl.textContent = "Sale Ended!";
      }
    }, 1000);

    // 35 NUMBER TASK 


//  document.addEventListener('DOMContentLoaded', () => {
//   const weightInput = document.getElementById('weight');
//   const heightInput = document.getElementById('height');
//   const bmiResult = document.getElementById('bmiResult');

//   function calculateBMI() {
//     const weight = parseFloat(weightInput.value);
//     const height = parseFloat(heightInput.value);

//     if (!weight || !height) {
//       bmiResult.textContent = "BMI: - | Category: -";
//       return;
//     }

//     const heightMeters = height / 100;
//     const bmi = weight / (heightMeters * heightMeters);
//     const bmiRounded = bmi.toFixed(2);

//     let category = "";
//     if (bmi < 18.5) category = "Underweight";
//     else if (bmi < 25) category = "Normal";
//     else if (bmi < 30) category = "Overweight";
//     else category = "Obese";

//     bmiResult.textContent = `BMI: ${bmiRounded} | Category: ${category}`;
//   }

//   weightInput.addEventListener('input', calculateBMI);
//   heightInput.addEventListener('input', calculateBMI);
// });



         // 36 NUMBER TASK 

//           const hamburger = document.getElementById('hamburger');
//   const sidebar = document.getElementById('sidebar');
//   const mainContent = document.getElementById('mainContent');

//   hamburger.addEventListener('click', () => {
//     sidebar.classList.toggle('collapsed');
//     mainContent.classList.toggle('expanded');
//   });