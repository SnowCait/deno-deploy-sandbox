Deno.cron("test", "* * * * *", () => {
  console.log("ok");
});
