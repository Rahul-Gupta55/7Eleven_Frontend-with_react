import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const StoreLocatorBanner = () => {
  const [inputValue, setInputValue] = useState('');
  const [showError, setShowError] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const navigate = useNavigate();

  const handleArrowClick = () => {
    if (!inputValue.trim()) {
      setShowError(true);
      setShowFeedback(false);
      return;
    }
    setShowError(false);
    setShowFeedback(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleArrowClick();
  };

  const handleViewStores = () => {
    const q = inputValue.trim();
    navigate(`/store?q=${encodeURIComponent(q)}`);
  };

  return (
    <div className="store-locator-strip" aria-label="Store locator">
      <form className="store-locator-panel" onSubmit={handleSubmit} noValidate>
        <label className="store-locator-heading" htmlFor="store-locator-input">
          Store Locator
        </label>

        <div className="store-locator-field">
          <div className="store-locator-input-row">
            <svg
              className="store-locator-pin"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden
            >
              <path
                d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="1.75" />
            </svg>
            <input
              id="store-locator-input"
              type="text"
              className="store-locator-input"
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                if (showError) setShowError(false);
                if (showFeedback) setShowFeedback(false);
              }}
              placeholder="City, state, or ZIP"
              autoComplete="off"
            />
            <button
              type="submit"
              className="store-locator-arrow-btn"
              aria-label="Search stores"
            >
              <svg
                className="store-locator-arrow"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden
              >
                <path
                  d="M5 12h14M12 5l7 7-7 7"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
          <span className="store-locator-rule" aria-hidden />
        </div>

        {showError && (
          <p className="store-locator-error" role="alert">
            <span className="store-locator-error-icon" aria-hidden>
              !
            </span>
            This field is required.
          </p>
        )}

        {showFeedback && (
          <div className="store-locator-feedback">
            <p>Ready to find stores near &ldquo;{inputValue.trim()}&rdquo;.</p>
            <button type="button" className="store-locator-feedback-btn" onClick={handleViewStores}>
              View stores
            </button>
          </div>
        )}
      </form>
    </div>
  );
};

export default StoreLocatorBanner;
