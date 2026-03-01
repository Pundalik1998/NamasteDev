// const span = document.createElement("span");
// span.textContent= "Hello PM";

// const divElement = document.getElementById("root");
// divElement.append(span);

// const heading = React.createElement("h1",{},"Hello from react")
// const root = ReactDOM.createRoot(document.getElementById("root"));

// root.render(heading);

const parent = React.createElement("div",{id:"parent"},[
    React.createElement("div",{id: "child"},[
       React.createElement("h1", {}, "heading 1"),
       React.createElement("h2", {}, "Heading 2") 
    ]),
    [
        React.createElement("div",{id: "child2"},[
            React.createElement("h1", {},"Heading 3"),
        React.createElement("h2",{},"Heading 4") 
        ])
    ]
])

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent)