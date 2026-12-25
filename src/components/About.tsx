import { useState } from "react";

export const checkPasswordStrength = (password: string) => {
  const checks = {
    length: password.length >= 8,
    upper: /[A-Z]/.test(password),
    lower: /[a-z]/.test(password),
    number: /\d/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };

  const trueCount = Object.values(checks).filter(
    (value) => value === true,
  ).length;
};

const About = () => {
  const [password, setPassword] = useState("");

  const onCheckStrengthClick = () => {
    checkPasswordStrength(password);
  };

  return (
    <div>
      <h2>Password Strength Checker</h2>
      <input value={password} onChange={(e) => setPassword(e.target.value)} />

      <button onClick={onCheckStrengthClick}>Check Strength</button>
    </div>
  );
};

export default About;
