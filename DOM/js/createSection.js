// methood 1 

// find parent 
const parent = document.querySelector('body');

// Create Section

// const listSection = document.createElement('section');

// const listH1 = document.createElement('h1');
// listH1.innerText = 'Hello I am Created by js yeahhhh';
// listSection.appendChild(listH1);



// const listUl = document.createElement('ul');
// listSection.appendChild(listUl);
// const li1 = document.createElement('li');
// li1.innerText = 'I am 1st';
// listUl.appendChild(li1);

// const li2 = document.createElement('li');
// li2.innerText = 'I am 2nd';
// listUl.appendChild(li2);

// const li3 = document.createElement('li');
// li3.innerText = 'I am 3rd';
// listUl.appendChild(li3);


// // append section to parent 

// parent.appendChild(listSection);


// methood 2 

const listSection = document.createElement('section');

listSection.innerHTML = `
<h1>Hello World</h1>
<ul>
    <li>Hello Iam One</li>
    <li>Hello Iam One</li>
    <li>Hello Iam One</li>
    <li>Hello Iam One</li>
    <li>Hello Iam One</li>
    <li>Hello Iam One</li>
    <li>Hello Iam One</li>
    <li>Hello Iam One</li>
    <li>Hello Iam One</li>

</ul>

`;
parent.appendChild(listSection);



