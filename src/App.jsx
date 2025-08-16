import React from "react";
import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";

const App = () => {
  const firstName = "Henry";

  return (
    <div className="min-h-screen bg-gray-500 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-lg p-6 max-w-sm text-center space-y-4">
        <Image />
        <Name />
        <Price />
        <Description />
        <p className="mt-4 text-lg font-medium">
          Hello, {firstName ? firstName : "there"}!
        </p>
        {firstName && (
          <img
            src="https://images.unsplash.com/photo-1672925216556-c995d23aab2e?q=80&w=854&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="User"
            className="mx-auto rounded-full"
          />
        )}
      </div>
    </div>
  );
};

export default App;
