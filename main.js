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

    