import React from "react";
import { useLoaderData } from "react-router-dom";

import foodImg from "../assets/foodRecipe.png"; // adjust path if needed

export const Recipe = () => {
  const data = useLoaderData();
  console.log(
    "data inside the recipe component is " + JSON.stringify(data)
  );

  return (
    <>
      {data?.data?.map((item) => {
        return (
          <div key={item._id} className="card">
            <img src={foodImg} width="120px" height="100px" />

            <div className="card-body">
              <div className="title">{item.title}</div>

              <div className="icons">
                <div className="timer">
                 {item.time}
                </div>

              
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
};