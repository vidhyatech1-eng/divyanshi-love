"use client";

import { useEffect, useRef, useState } from "react";
import { Delete, RotateCcw } from "lucide-react";

const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];

export default function PinKeypad({ onSuccess }) {
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);
  const [checking, setChecking] = useState(false);
  const verifying = useRef(false);

  const addDigit = (digit) => {
    if (pin.length >= 4 || checking) return;
    setError(false);
    setPin((value) => value + digit);
  };

  useEffect(() => {
    if (pin.length !== 4 || verifying.current) return;

    const verify = async () => {
      verifying.current = true;
      setChecking(true);
      try {
        const response = await fetch("/api/verify-pin", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ pin }),
        });
        const data = await response.json();
        if (data.ok) {
          onSuccess();
        } else {
          setError(true);
          setTimeout(() => setPin(""), 550);
        }
      } catch {
        setError(true);
        setTimeout(() => setPin(""), 550);
      } finally {
        setChecking(false);
        verifying.current = false;
      }
    };

    verify();
  }, [pin, onSuccess]);

  return (
    <div className={`pin-panel ${error ? "pin-error" : ""}`}>
      <div className="pin-dots" aria-label={`${pin.length} of 4 digits entered`}>
        {[0, 1, 2, 3].map((index) => (
          <span key={index} className={pin[index] ? "filled" : ""} />
        ))}
      </div>
      <div className="pin-grid">
        {keys.map((key) => (
          <button key={key} type="button" onClick={() => addDigit(key)}>
            {key}
          </button>
        ))}
        <button
          type="button"
          aria-label="Clear PIN"
          onClick={() => setPin("")}
        >
          <RotateCcw size={18} />
        </button>
        <button type="button" onClick={() => addDigit("0")}>0</button>
        <button
          type="button"
          aria-label="Delete last digit"
          onClick={() => setPin((value) => value.slice(0, -1))}
        >
          <Delete size={18} />
        </button>
      </div>
      <p className="pin-status" aria-live="polite">
        {error ? "That code is not quite right." : checking ? "Unlocking..." : "Four digits open the vault"}
      </p>
    </div>
  );
}
