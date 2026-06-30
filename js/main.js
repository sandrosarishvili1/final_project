// --------burger menu----------- //
var burger = document.getElementById("burger");
var nav = document.getElementById("nav");

burger.onclick = function() {
  nav.classList.toggle("open");
};




//------------scroll to top button-------------//
var toTop = document.getElementById("toTop");

window.onscroll = function() {
  if (window.scrollY > 300) {
    toTop.classList.add("show");
  } else {
    toTop.classList.remove("show");
  }
};

toTop.onclick = function() {
  window.scrollTo({ top: 0, behavior: "smooth" });
};



// ---------API Open-Meteo ------------//
var cards = document.getElementById("cards");

var cities = [
  { name: "პარიზი",     country: "საფრანგეთი",       lat: 48.85, lon: 2.35,    img: "paris" },
  { name: "ტოკიო",      country: "იაპონია",          lat: 35.68, lon: 139.69,  img: "tokyo" },
  { name: "ნიუ-იორკი",  country: "აშშ",              lat: 40.71, lon: -74.01,  img: "newyork" },
  { name: "დუბაი",      country: "ემირატები",        lat: 25.20, lon: 55.27,   img: "dubai" },
  { name: "რომი",       country: "იტალია",          lat: 41.90, lon: 12.50, img: "rome" },
  { name: "ლონდონი",   country: "დიდი ბრიტანეთი", lat: 51.51, lon: -0.13, img: "london" },
  { name: "ტორონტო",   country: "კანადა",           lat: 43.65, lon: -79.38, img: "toronto" },
  { name: "სიდნეი",      country: "ავსტრალია",       lat: -33.86, lon: 151.21, img: "sydney" },
  { name: "მადრიდი",    country: "ესპანეთი",         lat: 40.41, lon: -3.70, img: "madrid" },
  { name: "მიუხენი",     country: "გერმანია",          lat: 48.13, lon: 11.58, img: "munic" },
  { name: "ბანგკოკი",     country: "ტაილანდი",       lat: 13.75, lon: 100.50, img: "bangkok" },
  { name: "კაირო",       country: "ეგვიპტე",          lat: 30.04, lon: 31.24, img: "cairo" }  
];

// api-numbers , ra ricxvs ra amindi sheesabameba
function getIcon(code) {
  if (code == 0) return "☀️";
  if (code <= 3) return "⛅";
  if (code <= 48) return "🌫️";
  if (code <= 67) return "🌧️";
  if (code <= 77) return "🌨️";
  if (code <= 82) return "🌧️";
  if (code >= 95) return "⛈️";
  return "🌍";
}

// for cycle - gaiaros yvela qalaqi da amoigos mati koortinatebi da chasvas cariel cvladebshi
function loadWeather() {
  var lats = "";
  var lons = "";
  for (var i = 0; i < cities.length; i++) {
    lats = lats + cities[i].lat;
    lons = lons + cities[i].lon;
    //daamatos mdzime siashi
    if (i < cities.length - 1) {
      lats = lats + ",";
      lons = lons + ",";
    }
  }

  // URL — Open-Meteo serveris linki, romelsac vugzavnit koordinatebs
  var url = "https://api.open-meteo.com/v1/forecast?latitude=" + lats +
            "&longitude=" + lons + "&current=temperature_2m,weather_code";

  // fetch — servers vugzavnit motxovnas
  fetch(url)
    .then(function(response) {
      // serveris response vaqcevt json formatshi
      return response.json();
    })
    .then(function(data) {
      // carieli striqoni for html cards
      var html = "";

      // for cycle - gavdivart yvela qalaqs
      for (var i = 0; i < cities.length; i++) {
        var c = cities[i];
        var temp = Math.round(data[i].current.temperature_2m); 
        var icon = getIcon(data[i].current.weather_code);

        // erti html card
        html = html + '<div class="card">';
        html = html + '<img src="https://picsum.photos/seed/' + c.img + '/600/400" alt="' + c.name + '">';
        html = html + '<div class="card__body">';
        html = html + '<h3>' + c.name + '</h3>';
        html = html + '<p>📍 ' + c.country + '</p>';
        html = html + '<p>' + icon + ' ' + temp + '°C</p>';
        html = html + '</div>';
        html = html + '</div>';
        // for ciklit chaicikleba
      }

      // chavsvat html cards boxshi
      cards.innerHTML = html;
    })
    .catch(function(err) {
      // if error
      cards.innerHTML = "<p>ამინდი ვერ ჩაიტვირთა</p>";
    });
}

// gavushvat function
loadWeather();


// ===== form validation ===== //

// vamowmebt yvela veli shevsebulia, saxeli, meili swori formati, passowrd strenght

var form = document.getElementById("signupForm");
// sucess notification, hidden at first
var formSuccess = document.getElementById("formSuccess");

// rodesac registracias daaweren
form.onsubmit = function(e) {
  // rom ar darestartdes browser
  e.preventDefault();

  // vigebt mnsihvnelobebs velebidan
  var fullname = document.getElementById("fullname").value.trim();
  var email = document.getElementById("email").value.trim();
  var password = document.getElementById("password").value;

  // tu romelime veli arasworia
  var hasError = false;

  // saxelis sheomowmeba
  var errFullname = document.getElementById("errFullname");
  if (fullname == "") {
    // tu carielia:
    errFullname.innerHTML = "შეიყვანეთ სახელი";
    hasError = true;
  } else {
    // tu shevsebulia, cariels vtovebt
    errFullname.innerHTML = "";
  }

  // --- mail regex ---
  // min 1 character before @, @, min 1 character after @, dot, min 2 characters after dot
  var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var errEmail = document.getElementById("errEmail");
  if (email == "") {
    errEmail.innerHTML = "შეიყვანეთ მეილი";
    hasError = true;
  } else if (emailRegex.test(email) == false) {
    // emtxveva tu ara mail nimushs
    errEmail.innerHTML = "არასწორი მეილი (მაგ: name@mail.com)";
    hasError = true;
  } else {
    // tu sworia, cariels vtovebt
    errEmail.innerHTML = "";
  }

  // --- paswword regex ---
  // min 8 characters, min 1 uppercase letter, min 1 number
  var passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
  var errPassword = document.getElementById("errPassword");
  if (password == "") {
    errPassword.innerHTML = "შეიყვანეთ პაროლი";
    hasError = true;
  } else if (passwordRegex.test(password) == false) {
    errPassword.innerHTML = "მინ. 8 სიმბოლო, ერთი Uppercase და ერთი ციფრი";
    hasError = true;
  } else {
    errPassword.innerHTML = "";
  }

  // tu yvela veli shevsebulia, vugzavnit success message
  if (hasError == false) {
    formSuccess.hidden = false;
    form.reset()
    // after 5sec, formSuccess message hidden
    setTimeout(function() {
      formSuccess.hidden = true;  
    }, 5000);
  }
};


// ===== password show/hide =====

var togglePassword = document.getElementById("togglePassword");
var passwordInput = document.getElementById("password");

// when user clicks on the eye button, toggle password visibility
togglePassword.onclick = function() {
  if (passwordInput.type == "password") {
    // if hidden — show it
    passwordInput.type = "text";
    togglePassword.innerHTML = "🙈";
  } else {
    // if visible — hide it
    passwordInput.type = "password";
    togglePassword.innerHTML = "👁️";
  }
};


// ===== cookie banner ===== //

var cookieBanner = document.getElementById("cookie");
var cookieAccept = document.getElementById("cookieAccept");
var cookieReject = document.getElementById("cookieReject");

// shevamowmot localstorage
if (localStorage.getItem("cookieDecision")) {
  //tu ukve accepted/denied, banner hide
  cookieBanner.style.display = "none";
} else {
  //tu ar accepted/denied, show banner
  cookieBanner.style.display = "flex"; 
}

// banneris dahaideba da amis localstorageshi shenaxva
function handleCookieDecision(decision) {
  localStorage.setItem("cookieDecision", decision);
  //foce banner tohide
  cookieBanner.style.display = "none";
}

cookieAccept.onclick = function() {
  handleCookieDecision("accepted");
};

cookieReject.onclick = function() {
  handleCookieDecision("rejected");
};

// clearing localstorage - inspect, console, localStorage.clear()