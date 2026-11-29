import React from "react";
import { REVIEWS } from "@/data/reviews";

export default function ClientReviews() {
  return (
    <section className="suncore-s suncore-alt" id="reviews">
      <div className="suncore-w">
        <span className="suncore-ey suncore-rv">Client reviews</span>
        <h2 className="suncore-rv">Why clients recommend us</h2>

        <div className="suncore-qg">
          {REVIEWS.map((review) => (
            <div key={review.id} className="suncore-q suncore-rv">
              <p>&ldquo;{review.quote}&rdquo;</p>
              <div className="suncore-wh">
                <span className="suncore-av">{review.initials}</span>
                <div>
                  {review.name}
                  <small>{review.program}</small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
