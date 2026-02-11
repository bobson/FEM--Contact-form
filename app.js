document.addEventListener("DOMContentLoaded", () => {
  const from = document.querySelector("form");
  const submitBtn = document.querySelector(".submit-btn");
  const alert = document.getElementById("alert");

  submitBtn.addEventListener("click", handleSubmit);

  function handleSubmit(e) {
    e.preventDefault();
    let errors = [];

    // Validate all non-radio non-checkbox inputs
    document.querySelectorAll("input[required], textarea").forEach((input) => {
      let errMsg = document.getElementById(`${input.id}-error`);
      const isValid = input.checkValidity();

      errMsg.ariaHidden = isValid;
      input.setAttribute("data-valid", isValid);
      if (!isValid) errors.push(errMsg);
    });

    // Validate radio group
    const radioGroup = document.querySelectorAll("input[type='radio']");
    const radioError = document.getElementById("query-error");
    const checked = Array.from(radioGroup).some((radio) => radio.checked);

    radioError.ariaHidden = checked;

    if (!checked) errors.push(radioError);

    if (errors.length === 0) from.reset();

    alert.classList.toggle("visualyhidden", errors.length);
  }
});
