class TimerBanner extends HTMLElement {
  constructor() {
    super();
    this.targetDate = 0;
    //let date_days = 0;
    const date_hour = 2;
    const date_min = 59;
    const date_sec = 59;
    this.dateObj = { 
      //days: date_days,
      hours: date_hour,
      minutes: date_min,
      seconds: date_sec 
    }
  }

  connectedCallback() {
    this.additionalTime = this.addTimeToDateWithMilliseconds(
      new Date(),
      this.dateObj
    );

    this.updateCountdown = this.updateCountdown.bind(this);
    this.timer = setInterval(this.updateCountdown, 1000);
  }
  updateCountdown() {
    const now = new Date().getTime();
    this.targetDate = this.additionalTime.getTime();
    if(this.targetDate > 0) {
        
    } else {
        this.querySelector(".timer-vanity").classList.add('d-none');
    }
    const distance = this.targetDate - now;

    // Calculate days, hours, minutes, and seconds
    //const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    //const dayElem = document.querySelector(".timer-day");
    const hrElem = this.querySelector(".timer-hr");
    const minElem = this.querySelector(".timer-min");
    const secElem = this.querySelector(".timer-sec");

    // Display the countdown
    //if(dayElem) dayElem.querySelector("span").innerText = days < 10 ? "0" + days+'d' : days+'d';
    //dayElem.querySelector("p").innerText = days < 2 ? "Day" : "Days";
    if(hrElem) hrElem.querySelector("span").innerText = hours < 10 ? "0" + hours : hours;
    //hrElem.querySelector("p").innerText = hours < 2 ? "Hour" : "Hours";
    if(minElem) minElem.querySelector("span").innerText = minutes < 10 ? "0" + minutes : minutes;
    //minElem.querySelector("p").innerText = minutes < 2 ? "Minute" : "Minutes";
    if(secElem) secElem.querySelector("span").innerText = seconds < 10 ? "0" + seconds : seconds;
    //secElem.querySelector("p").innerText = minutes < 2 ? "Second" : "Seconds";

    // If the countdown is finished, display a message
    if (distance <= 0) {
        clearInterval(timer);
        if(dayElem) dayElem.querySelector("span").innerText = "0";
        if(hrElem) hrElem.querySelector("span").innerText = "00";
        if(minElem) minElem.querySelector("span").innerText = "00";
        if(secElem) secElem.querySelector("span").innerText = "00";
    }
  }

  addTimeToDateWithMilliseconds(date, { days = 0, hours = 0, minutes = 0, seconds = 0 }) {
    const milliseconds =
      (days * 24 * 60 * 60 * 1000) +
      (hours * 60 * 60 * 1000) +
      (minutes * 60 * 1000) +
      (seconds * 1000);
    return new Date(date.getTime() + milliseconds);
  }
}
if (document.getElementsByTagName("timer-banner")) {
  customElements.define("timer-banner", TimerBanner);
}