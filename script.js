'use strict';

const btn = document.querySelector('.btn-country');
const countriesContainer = document.querySelector('.countries');
const renderError = function () {};
// const renderCountry = function (country) {
//   countriesContainer.insertAdjacentHTML('beforeend', html);
//   countriesContainer.style.opacity = 1;
// };

// const renderCountry = function (data, className = '') {
//   const html = `
//   <article class="country ${className}">
//     <img class="country__img" src="${data.flag}" />
//     <div class="country__data">
//       <h3 class="country__name">${data.name}</h3>
//       <h4 class="country__region">${data.region}</h4>
//       <p class="country__row"><span>👫</span>${(
//         +data.population / 1000000
//       ).toFixed(1)} people</p>
//       <p class="country__row"><span>🗣️</span>${data.languages[0].name}</p>
//       <p class="country__row"><span>💰</span>${data.currencies[0].name}</p>
//     </div>
//   </article>
//   `;
//   countriesContainer.insertAdjacentHTML('beforeend', html);
//   countriesContainer.style.opacity = 1;
// };

// const renderError = function (msg) {
//   countriesContainer.insertAdjacentText('beforeend', msg);
//   countriesContainer.style.opacity = 1;
// };

// // NEW COUNTRIES API URL (use instead of the URL shown in videos):
// // https://restcountries.com/v2/name/portugal

// // NEW REVERSE GEOCODING API URL (use instead of the URL shown in videos):
// // https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}

// ///////////////////////////////////////
// // const country = prompt('which country do you want to know about?');

// ///////////////////////////////////////////
// ///// XML HTTP Requests

// // const learnCountry = function (countryName) {
// //   const request = new XMLHttpRequest();
// //   request.open('GET', `https://restcountries.com/v2/name/${countryName}`);
// //   request.send();
// //   request.addEventListener('load', function () {
// //     const [data] = JSON.parse(this.responseText);
// //     console.log(data);

// //     countriesContainer.insertAdjacentHTML(
// //       'beforeend',
// //       `<article class="country">
// //                 <img class="country__img" src="${data.flags.svg}" />
// //                 <div class="country__data">
// //                     <h3 class="country__name">${data.name}</h3>
// //                     <h4 class="country__region">${data.region}</h4>
// //                      <p class="country__row"><span>👫</span>${data.population ? (+data.population / 1000000).toFixed(1) : 'N/A'}M people</p>
// //                     <p class="country__row"><span>🗣️</span>${data.languages[0].name}</p>
// //                     <p class="country__row"><span>💰</span>${data.currencies[0].name}</p>
// //                 </div>
// //             </article>`,
// //     );
// //     countriesContainer.style.opacity = '1';
// //   });
// // };

// // learnCountry('Kenya');
// // learnCountry('Australia');
// // learnCountry('Canada');

// ////////////////////////////////////////////////////////////////
// /////Fetch API Requests
// // const request = fetch(`https://restcountries.com/v2/name/portugal`);
// // console.log(request);

// const getCountry = function (country) {
//   fetch(`https://restcountries.com/v2/name/${country}`)
//     .then(result => {
//       console.log(result);
//       if (!result.ok) throw new Error(`Cannot find country (${result.status})`);
//       return result.json();
//     })
//     .then(data => {
//       renderCountry(data[0]);
//       const neighbour = data[0].borders?.[0];

//       //country 2
//       return fetch(`https://restcountries.com/v2/alpha/${neighbour}`);
//     })
//     .then(response => response.json())
//     .then(data => renderCountry(data, `neighbour`))
//     .catch(err => {
//       console.log(err);
//       console.error(`${err} ❗🚩`);
//       renderError(`Something went wrong. ${err.message}. Please try again.`);
//     })
//     .finally(() => {
//       countriesContainer.style.opacity = 1;
//     });
// };

// // getCountry('Kenya');
// btn.addEventListener('click', function () {
//   getCountry('kenya');
// });

// getCountry('ff');

///// challenge 1 ////////

/* 
In this challenge you will build a function 'whereAmI' which renders a country ONLY based on GPS coordinates. For that, you will use a second API to geocode coordinates.

Here are your tasks:

PART 1
1. Create a function 'whereAmI' which takes as inputs a latitude value (lat) and a longitude value (lng) (these are GPS coordinates, examples are below).
2. Do 'reverse geocoding' of the provided coordinates. Reverse geocoding means to convert coordinates to a meaningful location, like a city and country name. Use this API to do reverse geocoding: https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}.
The AJAX call will be done to a URL with this format: https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=52.508&longitude=13.381. Use the fetch API and promises to get the data. Do NOT use the getJSON function we created, that is cheating 😉
3. Once you have the data, take a look at it in the console to see all the attributes that you recieved about the provided location. Then, using this data, log a messsage like this to the console: 'You are in Berlin, Germany'
4. Chain a .catch method to the end of the promise chain and log errors to the console
5. This API allows you to make only 3 requests per second. If you reload fast, you will get this error with code 403. This is an error with the request. Remember, fetch() does NOT reject the promise in this case. So create an error to reject the promise yourself, with a meaningful error message.

PART 2
6. Now it's time to use the received data to render a country. So take the relevant attribute from the geocoding API result, and plug it into the countries API that we have been using.
7. Render the country and catch any errors, just like we have done in the last lecture (you can even copy this code, no need to type the same code)

TEST COORDINATES 1: 52.508, 13.381 (Latitude, Longitude)
TEST COORDINATES 2: 19.037, 72.873
TEST COORDINATES 2: -33.933, 18.474

GOOD LUCK 😀
*/

const whereAmI = function (lat, lng) {
  fetch(
    `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}`,
  ).then(function (response) {
    console.log(response.json());
  });
};
whereAmI(52.508, 13.381);

///////////////////////////// (271) Building a simple promise ////////////////////////////

const loterryPromise = new Promise(function (resolve, reject) {
  console.log('Draw currently ongoing...');

  setTimeout(function () {
    if (Math.random() >= 0.5) {
      resolve('you have won the lottery 🎊🥳');
    } else {
      reject(new Error('you lost 😭💔'));
    }
  }, 2000);
});

loterryPromise.then(res => console.log(res)).catch(err => console.error(err));

//promisifying the timeout function
const wait = function (seconds) {
  return new Promise(function (resolve) {
    setTimeout(resolve, seconds * 1000);
  });
};

wait(1)
  .then(() => {
    console.log('I waited for 1 seconds');
    return wait(1);
  })
  .then(() => {
    console.log('I have waited for 2 second');
    return wait(1);
  })
  .then(() => {
    console.log('I waited for 3 seconds');
    return wait(1);
  })
  .then(() => {
    console.log('I waited for 4 seconds');
    return wait(1);
  });

//
