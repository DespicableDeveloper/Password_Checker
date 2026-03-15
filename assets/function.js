let input = document.querySelector("input");
let label = document.querySelector("label");
let icon = document.getElementById("eyeicon");
let bar_prog = document.querySelector(".progress-bar");
let btn = document.querySelector(".btn-success");
let progress = document.querySelector(".progress");
let p_h_s = document.querySelector(".pass_h_s");
let maincolor = getComputedStyle(document.documentElement).getPropertyValue("--primary-color");
let progresscolor = getComputedStyle(document.documentElement).getPropertyValue("--progress-color");
let dom_body = document.documentElement.style;
let password_status = document.querySelector("#pass-status");
let password_patter_icon = document.querySelectorAll(".wrong");
let pass_p_icon_view = document.querySelectorAll(".password_p_icon");
let iconshow_val = "M607.5-372.5Q660-425 660-500t-52.5-127.5Q555-680 480-680t-127.5 52.5Q300-575 300-500t52.5 127.5Q405-320 480-320t127.5-52.5Zm-204-51Q372-455 372-500t31.5-76.5Q435-608 480-608t76.5 31.5Q588-545 588-500t-31.5 76.5Q525-392 480-392t-76.5-31.5ZM214-281.5Q94-363 40-500q54-137 174-218.5T480-800q146 0 266 81.5T920-500q-54 137-174 218.5T480-200q-146 0-266-81.5ZM480-500Zm207.5 160.5Q782-399 832-500q-50-101-144.5-160.5T480-720q-113 0-207.5 59.5T128-500q50 101 144.5 160.5T480-280q113 0 207.5-59.5Z";
let iconhide_val = "m644-428-58-58q9-47-27-88t-93-32l-58-58q17-8 34.5-12t37.5-4q75 0 127.5 52.5T660-500q0 20-4 37.5T644-428Zm128 126-58-56q38-29 67.5-63.5T832-500q-50-101-143.5-160.5T480-720q-29 0-57 4t-55 12l-62-62q41-17 84-25.5t90-8.5q151 0 269 83.5T920-500q-23 59-60.5 109.5T772-302Zm20 246L624-222q-35 11-70.5 16.5T480-200q-151 0-269-83.5T40-500q21-53 53-98.5t73-81.5L56-792l56-56 736 736-56 56ZM222-624q-29 26-53 57t-41 67q50 101 143.5 160.5T480-280q20 0 39-2.5t39-5.5l-36-38q-11 3-21 4.5t-21 1.5q-75 0-127.5-52.5T300-500q0-11 1.5-21t4.5-21l-84-82Zm319 93Zm-151 75Z";
let correcticon = "M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z";
let wrongicon = "m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z";
btn.setAttribute("disabled", "true");

icon.addEventListener("click", function () {

    input.focus();
    if (p_h_s.getAttribute("d") == iconshow_val) {


        p_h_s.setAttribute("d", iconhide_val);
        input.setAttribute("type", "password");
    } else {
        p_h_s.setAttribute("d", iconshow_val)
        input.setAttribute("type", "text");


    }

});
function barprogress(pvalue) {
    progress.setAttribute("aria-valuenow", pvalue);
    bar_prog.style.width = `${pvalue}%`;



    if (pvalue > 0) {
        dom_body.setProperty("--progress-color", "#ff0000");
        password_status.innerHTML = "Weak Password";
        password_status.style.color = "#ff0000";

    }
    if (pvalue > 49) {

        dom_body.setProperty("--progress-color", "#ffa500");
        password_status.innerHTML = "Medium Password";
        password_status.style.color = "#ffa500";
    }
    if (pvalue > 89) {

        dom_body.setProperty("--progress-color", "#008000");
        password_status.innerHTML = "Strong Password";
        password_status.style.color = "#008000";
    }
}

// barprogress(90);
// for (let i = 0; i < 4; i++) {

//     password_patter_icon[i].setAttribute("fill", "#008000");
//     pass_p_icon_view[i].setAttribute("d", "M382-240 154-468l57-57 171 171 367-367 57 57-424 424Z");
// }


input.addEventListener("focus", function () {
    label.style.bottom = "25px";
    icon.style.display = "block";
    icon.setAttribute("fill", maincolor);
    label.style.color = maincolor;

});

input.addEventListener("blur", function () {
    if (input.value == "") {

        label.style.removeProperty("bottom");
        label.style.removeProperty("color");
        icon.style.display = "none";

    } else {

        input.focus();
    }

});




input.addEventListener("input", function () {

    let inputval = input.value;
    let progressvalues = 0;
    if (/[a-z]/.test(inputval) && /[A-Z]/.test(inputval)) {
        password_patter_icon[0].setAttribute("fill", "#008000");
        pass_p_icon_view[0].setAttribute("d", correcticon);
        progressvalues += 25;
        barprogress(progressvalues);

    }
    else {
        password_patter_icon[0].setAttribute("fill", "#989595");
        pass_p_icon_view[0].setAttribute("d", wrongicon);
        barprogress(progressvalues);

    }

    if (/\d/.test(inputval)) {
        password_patter_icon[1].setAttribute("fill", "#008000");
        pass_p_icon_view[1].setAttribute("d", correcticon);
        progressvalues += 25;
        barprogress(progressvalues);
    }
    else {
        password_patter_icon[1].setAttribute("fill", "#989595");
        pass_p_icon_view[1].setAttribute("d", wrongicon);
        barprogress(progressvalues);
    }

    if (/[!@#$%^&*]/.test(inputval)) {
        password_patter_icon[2].setAttribute("fill", "#008000");
        pass_p_icon_view[2].setAttribute("d", correcticon);
        progressvalues += 25;
        barprogress(progressvalues);
    }
    else {
        password_patter_icon[2].setAttribute("fill", "#989595");
        pass_p_icon_view[2].setAttribute("d", wrongicon);
        barprogress(progressvalues);
    }
    if (inputval.length == 10 && /[a-z]/.test(inputval) && /[A-Z]/.test(inputval) && /\d/.test(inputval) && /[!@#$%^&*]/.test(inputval)) {
        password_patter_icon[3].setAttribute("fill", "#008000");
        pass_p_icon_view[3].setAttribute("d", correcticon);
        progressvalues += 25;
        barprogress(progressvalues);
        console.log(inputval.length);

    }
    else {
        password_patter_icon[3].setAttribute("fill", "#989595");
        pass_p_icon_view[3].setAttribute("d", wrongicon);
        barprogress(progressvalues);
    }




    if (progressvalues == 100) {

        btn.removeAttribute("disabled");
    } else {
        btn.setAttribute("disabled", "true");

    }




});


btn.addEventListener("click", function () {
    alert("Your Password Format is Correct!");
    input.value = null;
});
