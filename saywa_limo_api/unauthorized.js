const unauthorizedPage = () => {
  const homePage = process.env.HOME_CLIENT_URL;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Unauthorized</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body {
      background: #111;
      color: #fff;
      font-family: 'Segoe UI', 'Roboto', Arial, sans-serif;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      margin: 0;
    }
    .container {
      text-align: center;
      padding: 2rem 2.5rem;
      border-radius: 16px;
      background: linear-gradient(135deg, #232526 0%, #000 100%);
      box-shadow: 0 6px 32px rgba(0,0,0,0.7);
      border: 1px solid #222;
      max-width: 350px;
    }
    .icon {
      font-size: 3.5rem;
      margin-bottom: 1rem;
      color: #ff2d55;
      display: inline-block;
      animation: shake .7s infinite alternate;
    }
    @keyframes shake {
      0% { transform: rotate(-6deg); }
      100% { transform: rotate(6deg); }
    }
    h1 {
      margin: 0 0 0.5rem 0;
      font-size: 2rem;
      font-weight: 700;
      letter-spacing: 1px;
    }
    p {
      color: #aaa;
      margin-bottom: 1.2rem;
      font-size: 1.05rem;
    }
    .back-btn {
      display: inline-block;
      padding: 0.65rem 1.4rem;
      border: none;
      border-radius: 7px;
      background: #222;
      color: #fff;
      font-size: 1rem;
      font-weight: 500;
      cursor: pointer;
      transition: background 0.2s;
      box-shadow: 0 2px 10px rgba(0,0,0,0.3);
      text-decoration: none;
    }
    .back-btn:hover {
      background: #ff2d55;
      color: #fff;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="icon">🔒</div>
    <h1>Unauthorized</h1>
    <p>You don’t have permission to access this page.<br>Please contact your administrator if you believe this is a mistake.</p>
    <a href=${homePage} class="back-btn">Go Home</a>
  </div>
</body>
</html>`;
};

module.exports = { unauthorizedPage };
