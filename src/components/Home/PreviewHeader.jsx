
import React from "react";
import "./PreviewHeader.css";

const PreviewHeader = () => {
  return (
    <div className="preview-header">

      {/* LEFT */}
      <div className="preview-logo">
        <a
          href="https://themeforest.net/item/pallikoodam-kids-school-wordpress-theme/25246614"
          target="_blank"
          rel="noopener noreferrer"
        >
          Envato Market
        </a>
      </div>

      {/* RIGHT */}
      <div className="preview-actions">
        <a
          href="https://themeforest.net/checkout/from_item/25246614?license=regular&support=bundle_6month"
          target="_blank"
          rel="noopener noreferrer"
        >
          Buy Now
        </a>
      </div>

    </div>
  );
};

export default PreviewHeader;