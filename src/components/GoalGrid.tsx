import React from "react";
import Image from "next/image";
import { GOAL_PROGRAMS } from "@/data/programs";

export default function GoalGrid() {
  return (
    <section className="suncore-s" id="programs">
      <div className="suncore-w">
        <span className="suncore-ey suncore-rv">Your goal</span>
        <h2 className="suncore-rv">
          Where do you want
          <br />
          your Canada <span className="suncore-r">to take you?</span>
        </h2>

        <div className="suncore-grid">
          {GOAL_PROGRAMS.map((item) => (
            <a key={item.id} href={item.link} className="suncore-c suncore-rv">
              <div className="suncore-goal-icon-box">
                <Image
                  src={item.icon}
                  alt={item.title}
                  width={40}
                  height={40}
                  style={{ width: "100%", height: "100%", objectFit: "contain" }}
                  loading="lazy"
                />
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span className="suncore-go">{item.actionText}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
