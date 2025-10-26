const parseArgs = () => {
  const res = [];
  const variables = process.argv.slice(2);
  for (let i = 0; i < variables.length; i += 2) {
    res.push([variables[i].replace("--", ""), variables[i + 1]]);
  }
  console.log(res.map((item) => `${item[0]} is ${item[1]}`).join(", "));
};

parseArgs();
