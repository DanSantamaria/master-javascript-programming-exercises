let customerData = {
  'Joe': {
    visits: 1
  },
  'Carol': {
    visits: 2
  },
  'Howard': {
    visits: 3
  },
  'Carrie': {
    visits: 4
  }
};

function greetCustomer(firstName) {
  let greeting = '';
  // your code here
	const visitor = customerData[firstName]; 
  if (visitor === undefined) greeting = 'Welcome! Is this your first time?';

  for(let v in visitor){
    if(visitor[v] === 0) greeting = 'Welcome! Is this your first time?';
    else if (visitor[v] === 1) greeting = `Welcome back, ${firstName}! We're glad you liked us the first time!`;
    else greeting = `Welcome back, ${firstName}! So glad to see you again!`;
  }
  return greeting;
}

console.log(greetCustomer('Joe')); // --> 'Welcome back, Joe! We're glad you liked us the first time!'
