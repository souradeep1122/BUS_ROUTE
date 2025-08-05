var express = require("express");
var router = express.Router();
const Data = require("./users");

const fetchBusData = require("./jsonUser");
/* GET users listing. */
router.get("/", async function (req, res, next) {
  /*
  //for auto suggestion
  try {
    const buses = await Data.find();

    const normalizedRouteMap = new Map();

    buses.forEach(bus => {
        bus.Routes.forEach(route => {
            const key = route.trim().toLowerCase(); // normalize
            if (!normalizedRouteMap.has(key)) {
                const cleaned = route.trim().replace(/\s+/g, ' ');
                const formatted = cleaned.charAt(0).toUpperCase() + cleaned.slice(1).toLowerCase();
                normalizedRouteMap.set(key, formatted);
            }
        });
    });

    const uniqueRoutes = Array.from(normalizedRouteMap.values()).sort();

    res.render('form3', { routes: uniqueRoutes }); // Render routes.ejs

    res.render('form')
    

} catch (err) {
    console.error('Error fetching routes:', err);
    res.status(500).send('Internal Server Error');
}

*/
  res.render("form");
});

//favicon.ico error prevention
router.get("/favicon.ico", (req, res) => res.status(204));

//route for fetiching data from the json folder
router.get("/json", (req, res) => {
  const buses = fetchBusData();
  const bus = Data.find();
  const bus2 = buses.find((b) => b.Busname === "91");

  const result = buses.filter(
    (bus) => bus.Routes.includes("Barasat") && bus.Routes.includes("Amdanga")
  );
  //console.log(result)

  res.render("alldata", { value: buses });
});

//route for saving the stops in database
router.post("/", async (req, res) => {
  const userData = new Data(req.body);
  await userData.save();
  res.send("data save sucessfully");
});

/*

//Route for all the data in database
router.get("/All", async function (req, res) {
  //const Alldata = await Data.find({Routes:"Bally"},{Busname:1,_id:0});
  //Db Querry For all busname which only pass through this routes mention
  const Buses = await Data.find({Routes:{$all:["College more","Birati"]}},{Routes:1,_id:0})
  const All = await Data.find({},{Routes:1,_id:0})
  res.render("Drop", { All });
  console.log(Buses);
  //res.render("Alldata", { Alldata });
  //res.render("User", { Alldata });
});

*/
router.get("/AllData", async function (req, res) {
  var regex = new RegExp(["^l-238$"], "i"); //for case sensetive search and exact match
  let All2 = await Data.find({ Busname: regex });

  //const stop = await Data.find({Routes:{$all:["haldiram","birati"]}})

  const Buses = await Data.find({}, { Busname: 0, _id: 0 });

  const routes = await Data.find();
  res.render("alldata", { value: routes });

  // res.send(stop);
});

//from itr data
router.get("/AllBus/:id", async function (req, res) {
  try {
    //for json search

    const buses = fetchBusData();

    const oneBus = buses.find(
      (bus) =>
        bus.id === Number(req.params.id)
    );

    //render and send the values to the ejs page
    res.render("Busdetail", { BusInfo: oneBus });
  } catch (err) {
    console.error("Error fetching routes:", err);
    res.status(500).send("Internal Server Error");
  }
});
// error route for error handling
router.get("/error", (req, res) => {
  render("error", { message: "Something went wrong." });
});

//route for unique array of all routes

router.get("/search", async (req, res) => {
  try {
    //changed the Data.Find() to fetchBusdata()
    const buses = await fetchBusData();

    const normalizedRouteMap = new Map();

    buses.forEach((bus) => {
      bus.Routes.forEach((route) => {
        const key = route.trim().toLowerCase(); // normalize
        if (!normalizedRouteMap.has(key)) {
          const cleaned = route.trim().replace(/\s+/g, " ");
          const formatted =
            cleaned.charAt(0).toUpperCase() + cleaned.slice(1).toLowerCase();
          normalizedRouteMap.set(key, formatted);
        }
      });
    });

    const uniqueRoutes = Array.from(normalizedRouteMap.values()).sort();

    res.render("Search", { routes: uniqueRoutes }); // Render routes.ejs
  } catch (err) {
    console.error("Error fetching routes:", err);
    res.status(500).send("Internal Server Error");
  }
});

router.get("/search/filter", async function (req, res) {
  const from = req.query.from?.trim();
  const to = req.query.to?.trim();
  const buses = fetchBusData();



  var regex = new RegExp(["^" + from + "$"], "i"); //for case sensetive search and exact match

  var regex2 = new RegExp(["^" + to + "$"], "i"); //for case sensetive search and exact match

  const stop = await Data.find({ Routes: { $all: [regex, regex2] } });

  //json method to find routes
  /*

  const regex3 = new RegExp(`\\b${from}\\b`, "i"); // \b for word boundary
  const regex4 = new RegExp(`\\b${to}\\b`, "i");
 
  const result = buses.filter(
    (bus) => bus.Routes.includes(from) && bus.Routes.includes(to)
  );

  //another regex example
  var regex7 = new RegExp("^" + from + "$", "i");
  var regex8 = new RegExp("^" + to + "$", "i");
*/
  const result2 = buses.filter(
    (bus) =>
      bus.Routes.some((route) => regex.test(route)) &&
      bus.Routes.some((route) => regex2.test(route))
  );

  res.render("AvailableBus", { buses: result2, from, to });

  //res.send(stop)

  //res.render("Alldata", { Alldata, oneUser });
});

router.get("/Post", (req, res, next) => {
  res.render("send");
  const data = req.body.name;
  console.log(data);
});

module.exports = router;
