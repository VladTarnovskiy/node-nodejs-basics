const parseEnv = () => {
  console.log(
    Object.entries(process.env)
      .filter(([key, value]) => key.includes("RSS_"))
      .map(([key, value]) => `${key}=${value}`)
      .join("; ")
  );
};

parseEnv();
