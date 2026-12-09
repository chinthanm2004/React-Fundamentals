// import { useState } from 'react';
// //import { createRoot } from 'react-dom/client';
// function Form()
//  {
//   const [name, setName] = useState("Chris");

//   const handleInput=(e)=>{setName(e.target.value)};

//   return (
//     <form>
//      <input type="text" name={name} onChange={handleInput}/>
//      <p>Current Name:{name}</p>
//     </form>
//   );
// }
// //createRoot(document.getElementById('root')).render(<Form/>);
// export default Form();





//Lift state up example


// This code creates a live search filter where typing into an input box immediately filters a list of fruits. It uses lifting state up so the search box and the list stay synchronized through their shared parent.
// (Note: There is a stray / on the very last line of your pasted snippet—make sure to remove that if you run the code).

// 1. The Parent Component: SearchPage

// SearchPage acts as the manager. It holds the data and coordinates the two child components.
// jsx
// const [searchText, setSearchText] = useState('');
// const fruits = ['Apple', 'Banana', 'Cherry', 'Date'];
// Use code with caution.
// • searchText: A state variable storing whatever the user has typed so far. It starts as an empty string ('').
// • setSearchText: The special function React gives us to update searchText. Calling this tells React to re-render the screen with the new text.
// • fruits: A standard array holding the master list of items.
// jsx
// <SearchBox inputValue={searchText} handleTyping={setSearchText} />
// <ProductList fruitArray={fruits} filterWord={searchText} />
// Use code with caution.
// • SearchBox connection: SearchPage hands searchText to SearchBox (labeled as inputValue) and gives it the setSearchText updater function (labeled as handleTyping).
// • ProductList connection: SearchPage hands the fruits array (labeled as fruitArray) and the current searchText (labeled as filterWord) to ProductList.

// 2. Child 1: SearchBox

// SearchBox is a controlled component. It does not remember what the user types on its own; it relies entirely on SearchPage.
// jsx
// function SearchBox({ inputValue, handleTyping }) {
// Use code with caution.
// • Using { inputValue, handleTyping } is JavaScript object destructuring. It unpacks the props sent by SearchPage so we can use them directly as variables.
// jsx
//   return (
//     <input
//       type="text"
//       value={inputValue}
//       onChange={(e) => handleTyping(e.target.value)}
//       placeholder="Search fruit..."
//     />
//   );
// Use code with caution.
// • value={inputValue}: Forces the <input> box to display whatever searchText currently is in SearchPage.
// • onChange={(e) => handleTyping(e.target.value)}: Every time you press a key, the onChange event fires. e.target.value grabs the new text inside the box and passes it to handleTyping—which is actually calling setSearchText up in SearchPage.

// 3. Child 2: ProductList

// ProductList is a display component. It takes the raw list and the search word, filters them, and renders HTML.
// jsx
// function ProductList({ fruitArray, filterWord }) {
// Use code with caution.
// • Unpacks fruitArray (the parent's fruits) and filterWord (the parent's searchText).
// jsx
//   const matchingFruits = fruitArray.filter((fruit) =>
//     fruit.toLowerCase().includes(filterWord.toLowerCase())
//   );
// Use code with caution.
// • .filter(...): Loops through fruitArray and builds a brand-new array (matchingFruits) containing only the items that pass the test.
// • .toLowerCase(): Converts both the fruit name (e.g., "Apple") and the search word (e.g., "ap") to lowercase so the search isn't case-sensitive.
// • .includes(...): Checks if the fruit name contains the typed letters. (When filterWord is '', .includes('') is true for everything, so all fruits show initially).
// jsx
//   return (
//     <ul>
//       {matchingFruits.map((fruit) => (
//         <li key={fruit}>{fruit}</li>
//       ))}
//     </ul>
//   );
// Use code with caution.
// • .map(...): Transforms each string in matchingFruits into a React <li> element.
// • key={fruit}: A unique identifier React requires when rendering lists so it can efficiently track which items were added, changed, or removed.

// Step-by-Step: What Happens When You Type "b"?

// 1. Event: You type "b" into the <input> inside SearchBox.
// 2. Child calls Parent: onChange triggers handleTyping("b"), which executes setSearchText("b") inside SearchPage.
// 3. State Updates: SearchPage updates searchText from '' to 'b' and re-runs its code.
// 4. Props Flow Down:
// 	• SearchBox receives inputValue="b", so the letter "b" visibly appears inside the input box.
// 	• ProductList receives filterWord="b".
// 5. List Updates: ProductList filters ['Apple', 'Banana', 'Cherry', 'Date'] down to ['Banana'] and updates the screen.


import { useState } from 'react';

// Parent holds the state: `searchText` and `setSearchText`
export default function SearchPage() {
  const [searchText, setSearchText] = useState('');
  const fruits = ['Apple', 'Banana', 'Cherry', 'Date'];

  return (
    <div>
      {/* Prop names (left) differ from the parent's state names (right) */}
      <SearchBox inputValue={searchText} handleTyping={setSearchText} />
      <ProductList fruitArray={fruits} filterWord={searchText} />
    </div>
  );
}

// Child 1 uses its own parameter names: `inputValue` and `handleTyping`
function SearchBox({ inputValue, handleTyping }) {
  return (
    <input
      type="text"
      value={inputValue}
      onChange={(e) => handleTyping(e.target.value)}
      placeholder="Search fruit..."
    />
  );
}

// Child 2 uses its own parameter names: `fruitArray` and `filterWord`
function ProductList({ fruitArray, filterWord }) {
  const matchingFruits = fruitArray.filter((fruit) =>
    fruit.toLowerCase().includes(filterWord.toLowerCase())
  );

  return (
    <ul>
      {matchingFruits.map((fruit) => (
        <li key={fruit}>{fruit}</li>
      ))}
    </ul>
  );
}
