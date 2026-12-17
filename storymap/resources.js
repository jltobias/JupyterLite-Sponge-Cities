const stopResources = {
  auckland: {
    gauge: {
      title: "Auckland II · Waitematā Harbour, PSMSL 150",
      text: "This harbour gauge records monthly mean sea level from 1903 to 2000, with gaps. A waterfall lies between the restored parks and the harbour. To examine a storm at the parks, use local rainfall and creek levels. A 2010 engineering assessment identifies a flow gauge in Underwood Park.",
      url: "https://psmsl.org/data/obtaining/stations/150.php",
      download: {
        title: "Download monthly means in mm relative to the station’s Revised Local Reference",
        url: "https://psmsl.org/data/obtaining/rlr.monthly.data/150.rlrdata"
      }
    },
    datasets: [{
      title: "Underwood Park flow gauge before restoration",
      publisher: "NZ Transport Agency · groundwater assessment, PDF page 19",
      url: "https://www.nzta.govt.nz/assets/projects/completing-wrr/docs/docs-enquiry/application/g7-assessment-of-groundwater-effects.pdf#page=19"
    }, {
      title: "Auckland tide records, 1 m elevation data and sea-level projections through 2100",
      publisher: "Coastal data guide · model coverage and vertical datums",
      url: "../COASTAL_DATA.md#auckland-harbour-and-te-auaunga"
    }],
    videos: [{
      title: "Fly along Te Auaunga before construction and see the proposed wetlands",
      publisher: "Boffa Miskell · 2016 design fly-through",
      url: "https://www.youtube.com/watch?v=qRKwCFqXyDE"
    }],
    imageLinks: [{
      title: "Underwood Park in January 2011, before restoration",
      publisher: "Ingolfson · Wikimedia Commons, public domain",
      url: "https://commons.wikimedia.org/wiki/File:High_Quality_Paths_In_Underwood_Walmsley_III.jpg"
    }, {
      title: "Walmsley and Underwood reserves after restoration",
      publisher: "Boffa Miskell · project photographs",
      url: "https://www.boffamiskell.co.nz/news-insights/a-green-flag-award-for-te-auaunga-an-exemplar-of-blue-green-infrastructure"
    }],
    figure: {
      title: "How many park users did observers see per hour?",
      text: "The council team counted 330 people over 39 hours in 2016 and 1,585 over 54 hours in 2019. Dividing each count by its observation hours allows the two samples at Walmsley Park to be compared. Neither sample covers every hour the park was open.",
      source: "Otter · Auckland Council evaluation, section 3",
      url: "https://knowledgeauckland.org.nz/media/1857/tr2020-007-te-auaunga-awa-oakley-creek-impact-evaluation.pdf#page=20",
      bars: [{ label: "2016 · before restoration", value: 8.5 }, { label: "2019 · after restoration", value: 29.4 }],
      unit: "per hour",
      maximum: 30
    }
  },
  "new-york": {
    gauge: {
      title: "Bergen Point West Reach · NOAA 8519483",
      text: "This north shore station operated from 1981 to 2024. Richmond Creek drains through Fresh Kills to the Arthur Kill. To test for tidal backwater at the wetland, pair estuary levels with creek stage, rainfall and the elevations of channel controls.",
      url: "https://tidesandcurrents.noaa.gov/stationhome.html?id=8519483",
      download: {
        title: "Download hourly heights, 1–7 Jan 2024 (CSV, UTC, m MLLW)",
        url: "https://api.tidesandcurrents.noaa.gov/api/prod/datagetter?station=8519483&product=hourly_height&begin_date=20240101&end_date=20240107&datum=MLLW&units=metric&time_zone=gmt&format=csv&application=SpongeCitiesStorymap"
      }
    },
    videos: [{
      title: "Counting eels in Staten Island’s Bluebelt",
      publisher: "NYC Department of Environmental Protection · field video",
      url: "https://www.youtube.com/watch?v=WtvK1uAYo30"
    }],
    imageLinks: [{
      title: "Map and photographs of the Richmond Creek drainage corridor",
      publisher: "NYC Department of Environmental Protection · two-page field guide",
      url: "https://www.nyc.gov/assets/dep/downloads/pdf/water/stormwater/bluebelt-driving-tour.pdf"
    }],
    figure: {
      title: "Where did the suspended solids go?",
      text: "The 2003–2004 load estimate for wetland RC-5 uses incoming suspended solids as the denominator. The share leaving the wetland is the remainder after the measured 61% removal.",
      source: "O’Connor and Rossi · Journal of Environmental Engineering, 2009",
      url: "https://doi.org/10.1061/(ASCE)0733-9372(2009)135:11(1145)",
      bars: [
        { label: "Retained", value: 61 },
        { label: "Discharged", value: 39 }
      ],
      unit: "%",
      maximum: 100
    }
  },
  tucson: {
    gauge: {
      title: "Tucson Weather Forecast Office · historical rainfall",
      text: "The University of Arizona campus station, NOAA USC00028815, is near the two streets. It recorded 151.2 mm of rain in July 2007. Daily totals describe the rainfall that month. Resolving a flash flood requires finer timing, such as the five-minute radar rainfall and outlet water levels used in the High School Wash study.",
      url: "https://www.ncei.noaa.gov/cdo-web/datasets/GHCND/stations/GHCND%3AUSC00028815/detail",
      download: {
        title: "Download daily rainfall for July 2007 (CSV, mm)",
        url: "https://www.ncei.noaa.gov/access/services/data/v1?dataset=daily-summaries&stations=USC00028815&dataTypes=PRCP&startDate=2007-07-01&endDate=2007-07-31&format=csv&units=metric"
      }
    },
    datasets: [{
      title: "HighSchoolWatershed · study data and model results",
      publisher: "Yoganand Korgaonkar · Mendeley Data, version 1",
      url: "https://doi.org/10.17632/m9rg25ddnc.1"
    }, {
      title: "Regional rainfall and flow observations",
      publisher: "Pima County Regional Flood Control District · ALERT map",
      url: "https://alertmap.rfcd.pima.gov/gmap/gmap.html"
    }],
    videos: [{
      title: "How Tucson harvests street and roof runoff",
      publisher: "Tucson Water · citywide examples of curb cuts and other collection methods",
      url: "https://www.youtube.com/watch?v=QUL0bjzZTCI"
    }],
    imageLinks: [{
      title: "Rincon Heights walking map and volunteer planting photographs",
      publisher: "Watershed Management Group · field presentation, slide 8",
      url: "https://wrrc.arizona.edu/sites/default/files/c2e_wmg_riparian_restorationlisa.pdf#page=8"
    }, {
      title: "A Rincon Heights curb extension",
      publisher: "Living Streets Alliance · street design photographs",
      url: "https://www.livingstreetsalliance.org/news/quick-build-102"
    }],
    figure: {
      title: "How much runoff could the two streets retain?",
      text: "Psillas combined the estimated storage of the 78 curb extensions with the effect of replacing pavement with permeable ground. The bars give the estimated share of runoff retained in the 32.85-hectare study area for four one-hour design storms.",
      source: "Psillas · University of Arizona master’s thesis, 2015",
      url: "https://doi.org/10.13140/RG.2.1.4985.5763",
      bars: [
        { label: "1-year storm", value: 2.50 },
        { label: "2-year storm", value: 2.15 },
        { label: "10-year storm", value: 1.70 },
        { label: "100-year storm", value: 1.42 }
      ],
      unit: "%",
      maximum: 3
    }
  },
  harbin: {
    gauge: {
      title: "An inland wetland",
      text: "Street runoff feeds Qunli Stormwater Park. Rainfall, inflow and changes in wetland level are the relevant measurements here.",
      url: "https://www.tclf.org/landscapes/harbin-qunli-stormwater-park"
    },
    videos: [{
      title: "Qunli Stormwater Park project film",
      publisher: "Turenscape · choose Video on the project page",
      url: "https://www.turenscape.com/en/project/detail/435.html"
    }],
    imageLinks: [{
      title: "Aerial views, the site plan and a walk through the wetland",
      publisher: "American Society of Landscape Architects",
      url: "https://www.asla.org/awards-events-main-landing/honors-awards/pro-student-awards/2012-professional-awards/026"
    }],
    figure: null
  },
  singapore: {
    gauge: {
      title: "Tanjong Pagar · PSMSL 1746",
      text: "Monthly and annual mean sea level, 1989–2024, in millimetres relative to the station’s Revised Local Reference. The gauge is on the seaward side of Marina Barrage. Gates and pumps regulate discharge from the upstream reservoir.",
      url: "https://psmsl.org/data/obtaining/stations/1746.php",
      download: {
        title: "Open monthly observations (.rlrdata)",
        url: "https://psmsl.org/data/obtaining/rlr.monthly.data/1746.rlrdata"
      }
    },
    videos: [{
      title: "Restoring the Kallang River at Bishan–Ang Mo Kio Park",
      publisher: "PUB · project page with video",
      url: "https://www.pub.gov.sg/Public/Places-of-Interest/Our-Reservoirs-and-Waterways/Bishan-Ang-Mo-Kio-Park"
    }],
    imageLinks: [{
      title: "Explore the naturalised river",
      publisher: "National Parks Board, Singapore",
      url: "https://www.nparks.gov.sg/visit/parks/bishan-ang-mo-kio-park/special-features"
    }],
    figure: {
      title: "A longer path through the park",
      text: "PUB reports the approximate length of the watercourse through the park before and after restoration. The river gained length as it began to meander.",
      source: "PUB · Kallang River project guide, page 2",
      url: "https://www.pub.gov.sg/-/media/Images/Feature/Content-Pages/Resources/Publications/Pdfs/BishanPark.pdf#page=2",
      bars: [
        { label: "Concrete canal", value: 2.7 },
        { label: "Restored river", value: 3 }
      ],
      unit: "km",
      maximum: 3
    }
  },
  rotterdam: {
    gauge: {
      title: "Hoek van Holland · PSMSL 22",
      text: "Monthly and annual mean sea level at the North Sea entrance to the port, 1864–2025, in millimetres relative to the station’s Revised Local Reference. To assess storage at Benthemplein, use rainfall and water depth measured at the square.",
      url: "https://psmsl.org/data/obtaining/stations/22.php",
      download: {
        title: "Open monthly observations (.rlrdata)",
        url: "https://psmsl.org/data/obtaining/rlr.monthly.data/22.rlrdata"
      }
    },
    videos: [{
      title: "Smart urban water management at Benthemplein",
      publisher: "United Nations Office for Disaster Risk Reduction",
      url: "https://www.youtube.com/watch?v=dDkd_3vZchI"
    }, {
      title: "Compare Glasgow · making room in a canal before a storm",
      publisher: "Autodesk Water · Scottish Canals engineer Peter Robinson explains a second way to create urban flood storage",
      url: "https://www.youtube.com/watch?v=tgrNCtQUWUo"
    }],
    imageLinks: [{
      title: "The square, its basins and the paths water follows",
      publisher: "De Urbanisten · project photography and diagrams",
      url: "https://www.urbanisten.nl/work/benthemplein"
    }],
    figure: null
  },
  melbourne: {
    gauge: {
      title: "From Mount Evelyn to Port Phillip Bay",
      text: "Little Stringybark Creek is an inland headwater. Williamstown (PSMSL 93) provides regional coastal context only. Its 1894–2024 monthly series has gaps and lacks the historical datum information needed for a reliable long-term trend.",
      url: "https://psmsl.org/data/obtaining/stations/93.php"
    },
    videos: [{
      title: "Little Stringybark Creek: Keeping Stormwater in the Catchment",
      publisher: "Melbourne Water",
      url: "https://www.youtube.com/watch?v=AYJNcky_4fw"
    }],
    imageLinks: [{
      title: "A biofilter under construction and after planting",
      publisher: "Facility for Advancing Water Biofiltration · guide, PDF page 7",
      url: "https://watersensitivecities.org.au/wp-content/uploads/2022/04/fawb-adoption-guidelines-chapter3.pdf#page=7"
    }],
    figure: null
  },
  "sao-carlos": {
    gauge: {
      title: "Runoff on an inland plateau",
      text: "São Carlos lies in the interior of São Paulo state. Rainfall, runoff entering the basin and outflow during individual storms describe its performance. The regional study follows the urban Monjolinho catchment.",
      url: "https://doi.org/10.1080/02626667.2020.1729984"
    },
    videos: [],
    imageLinks: [{
      title: "The campus bioretention basin and its drainage area",
      publisher: "Brazilian Association of Sanitary and Environmental Engineering · Figure 1",
      url: "https://abes-dn.org.br/anaiseletronicos/36_Download/TrabalhosCompletosPDF/IV-016.pdf#page=3"
    }],
    figure: {
      title: "How much runoff stayed in the basin?",
      text: "For each of 29 storms monitored in 2016–2018, the researchers estimated the share of incoming runoff volume retained. These are the mean event efficiencies for each season at one basin.",
      source: "de Macedo and colleagues · Journal of Environmental Management, 2019",
      url: "https://doi.org/10.1016/j.jenvman.2019.109266",
      bars: [
        { label: "Dry season", value: 73 },
        { label: "Rainy season", value: 61 }
      ],
      unit: "%",
      maximum: 100
    }
  },
  kigali: {
    gauge: {
      title: "Freshwater streams in the Nyandungu valley",
      text: "Kigali is inland. Use local rainfall, wetland stage and flows at the park inlets and outlet to examine storage during a storm. The Rwanda Water Portal catalogues inland river gauges and gives their coordinates for checking catchment coverage.",
      url: "https://waterportal.rwb.rw/data/surface_water",
      download: {
        title: "Kigali airport daily rainfall, 2016 (139 of 366 days reported, CSV)",
        url: "https://www.ncei.noaa.gov/access/services/data/v1?dataset=daily-summaries&stations=RWM00064387&dataTypes=PRCP&startDate=2016-01-01&endDate=2016-12-31&format=csv&units=metric"
      }
    },
    videos: [{
      title: "Field teams survey Nyandungu’s biodiversity",
      publisher: "University of Rwanda · Center of Excellence in Biodiversity and Natural Resource Management",
      url: "https://www.youtube.com/watch?v=8cYcIQIA5oU"
    }],
    imageLinks: [{
      title: "Photographs of the ponds, vegetation and paths",
      publisher: "Wikimedia Commons · photographer and licence on each image page",
      url: "https://commons.wikimedia.org/wiki/Category:Nyandungu_Urban_Wetland_Eco-Tourism_Park"
    }],
    figure: {
      title: "Cropland within the Nyandungu park boundary",
      text: "Researchers classified satellite images from before and after restoration. The bars show the area mapped as cropland within the same study boundary in each year.",
      source: "Niyomugabo and colleagues · 2026, Table 1",
      url: "https://doi.org/10.37284/eajenr.9.3.5808",
      bars: [
        { label: "2008", value: 50.8 },
        { label: "2024", value: 4.03 }
      ],
      unit: "ha",
      maximum: 60
    }
  },
  beira: {
    gauge: {
      title: "Beira fishing harbour · PSMSL 1888",
      text: "The fishing-harbour gauge lies on the estuary side of the Chiveve’s tidal gate. PSMSL has monthly metric means for 1996–2000, with 67% completeness and no Revised Local Reference record. Comparing storm levels inside and outside the gate requires high-frequency records on both sides, gate operations and a common vertical datum.",
      url: "https://psmsl.org/data/obtaining/stations/1888.php",
      download: {
        title: "Open monthly metric observations (.metdata)",
        url: "https://psmsl.org/data/obtaining/met.monthly.data/1888.metdata"
      }
    },
    videos: [{
      title: "Opening the Chiveve River park",
      publisher: "TPF · supervising engineers, filmed at the December 2020 inauguration",
      url: "https://www.youtube.com/watch?v=_Vy3NVoj2Js"
    }],
    imageLinks: [{
      title: "The tidal outlet, mangrove planting and park",
      publisher: "World Bank · photographs in the Beira project account",
      url: "https://www.worldbank.org/en/news/feature/2022/01/31/building-resilience-through-green-gray-infrastructure-lessons-from-beira"
    }, {
      title: "Maps of the mangrove area along the Chiveve",
      publisher: "Lessons Learnt from Beira · Figure 3-12",
      url: "https://documents1.worldbank.org/curated/en/969931585303089862/pdf/Lessons-Learnt-from-Beira.pdf#page=31"
    }],
    figure: {
      title: "Mapped mangrove cover along the Chiveve",
      text: "The project review compared imagery of the same study area. By 2018, part of the former mangrove footprint had become open water in the restored channel and retention basin. The later park works were still under way.",
      source: "Lessons Learnt from Beira · Figure 3-12",
      url: "https://documents1.worldbank.org/curated/en/969931585303089862/pdf/Lessons-Learnt-from-Beira.pdf#page=31",
      bars: [
        { label: "2004", value: 5.4 },
        { label: "2012", value: 6 },
        { label: "2018", value: 2.8 }
      ],
      unit: "ha",
      maximum: 6
    }
  },
  "cape-town": {
    gauge: {
      title: "Simons Bay · PSMSL 826",
      text: "This False Bay gauge provides coastal context for Mitchells Plain. The 1957–2018 monthly and annual record uses a local Revised Local Reference, has gaps and carries a quality flag. The South African Navy Hydrographic Office requires permission to use the observations.",
      url: "https://psmsl.org/data/obtaining/stations/826.php"
    },
    videos: [{
      title: "Making use of stormwater ponds",
      publisher: "University of Cape Town · Engineering & the Built Environment",
      url: "https://www.youtube.com/watch?v=JgJkfYbUz-s"
    }],
    imageLinks: [{
      title: "School Pond, the infiltration swale and model layouts",
      publisher: "Tanyanyiwa and colleagues · Water, Figures 2, 3 and 9",
      url: "https://www.mdpi.com/2073-4441/17/2/145"
    }],
    figure: {
      title: "Modelled aquifer recharge at School Pond",
      text: "Estimated total managed aquifer recharge over the same 17-year simulation, after subtracting evapotranspiration. The comparison applies the historical weather record to the pond before and after its retrofit.",
      source: "Tanyanyiwa and colleagues · Water, 2025, Table 7",
      url: "https://www.mdpi.com/2073-4441/17/2/145",
      bars: [
        { label: "Original pond", value: 44500 },
        { label: "Retrofitted pond", value: 96800 }
      ],
      unit: "m³",
      maximum: 100000
    }
  },
  wuxi: {
    gauge: {
      title: "Wuxi (Da) · inland river stage, station 63202851",
      text: "During the plant survey, the gauge read 3.80 m at 08:00 on 1 July 2023 and reached 4.20 m that month. Both heights use the local Zhenjiang Wusong datum. The gauge tracks water levels in the inland river network. Assessing runoff at a rain garden also calls for local rainfall, inflow, outflow and pump records.",
      url: "https://www.tba.gov.cn/slbthlyglj/dbzsyq/dbzsyq.html",
      download: {
        title: "July 2023 Taihu Basin bulletin · river levels in Table 2 (PDF, Chinese)",
        url: "https://www.tba.gov.cn/slbthlyglj/upload/2ba2c05f-e1e4-4a35-8d86-303c02a4a9db.pdf#page=3"
      }
    },
    datasets: [
      {
        title: "Plant diversity in the Wuxi demonstration area",
        publisher: "Su and colleagues · Excel workbook, Figure 3 and 4 data",
        url: "https://zenodo.org/records/17686146"
      },
      {
        title: "Analysis code for the plant diversity study",
        publisher: "Su and colleagues · archived code",
        url: "https://doi.org/10.5281/zenodo.17687284"
      }
    ],
    videos: [{
      title: "Patrolling Wuxi’s waterways",
      publisher: "CCTV · Wuxi segment in episode 4, in Mandarin",
      url: "https://tv.cctv.com/2024/04/18/VIDEBN7qCC7J8NtI7TZgZR2T240418.shtml"
    }],
    imageLinks: [
      {
        title: "Map of retrofit projects across the Liangxi River catchment",
        publisher: "Su and colleagues · Figure 2C",
        url: "https://www.cell.com/cell-reports-sustainability/pdf/S2949-7906%2825%2900308-8.pdf#page=4"
      },
      {
        title: "Liangxi River in spring",
        publisher: "Wuxi Municipal People’s Government · river photographs",
        url: "https://en.wuxi.gov.cn/2023-04/05/c_874035.htm"
      }
    ],
    figure: {
      title: "Plant species recorded by facility type",
      text: "Species counted across surveyed rain gardens and bioswales in Wuxi in 2023. Each bar counts distinct species across facilities of that type. A species growing in both types contributes to both bars.",
      source: "Su and colleagues · Cell Reports Sustainability, 2026, Figure 3C and accompanying text",
      url: "https://doi.org/10.1016/j.crsus.2025.100612",
      bars: [
        { label: "Rain gardens", value: 63 },
        { label: "Bioswales", value: 35 }
      ],
      unit: "species",
      maximum: 70
    }
  },
  bangkok: {
    gauge: {
      title: "Fort Phrachula Chomklao · PSMSL 444",
      text: "Near the Chao Phraya river mouth, the Royal Thai Navy gauge records the downstream water level. The 1940–2024 series is 96% complete and carries a station-wide quality flag. PSMSL documents subsidence concerns and an applied datum correction from 2003 onward. Rainfall and pond-level observations are needed to evaluate storage at the park.",
      url: "https://psmsl.org/data/obtaining/stations/444.php",
      download: {
        title: "Download monthly mean sea level · mm above Revised Local Reference",
        url: "https://psmsl.org/data/obtaining/rlr.monthly.data/444.rlrdata"
      }
    },
    datasets: [
      {
        title: "Canopy study supplementary tables",
        publisher: "Kasikam and colleagues · Excel workbook accompanying the 2026 study",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/instance/12877087/bin/41598_2026_36098_MOESM1_ESM.xlsx"
      },
      {
        title: "River levels at Memorial Bridge, Bangkok",
        publisher: "Royal Irrigation Department · station C.4, 2022 hydrological yearbook",
        url: "https://water.rid.go.th/hyd/download/DA2022.pdf#page=43"
      },
      {
        title: "Lower Chao Phraya river and coastal flood scenarios",
        publisher: "Supharatid and Rojpratak · 2026 modeling study",
        url: "https://doi.org/10.1007/s11269-026-04548-9"
      }
    ],
    videos: [{
      title: "How to transform sinking cities into landscapes that fight floods",
      publisher: "Park designer Kotchakorn Voraakhom · TED",
      url: "https://www.ted.com/talks/kotchakorn_voraakhom_how_to_transform_sinking_cities_into_landscapes_that_fight_floods"
    }],
    imageLinks: [
      {
        title: "Follow water from the green roof to the pond",
        publisher: "LANDPROCESS · project photographs and design sections",
        url: "https://www.landprocess.co.th/chulalongkorn-university-centenray-park"
      },
      {
        title: "See the park and tree survey area",
        publisher: "Kasikam and colleagues · Figure 3, map and site photographs",
        url: "https://www.nature.com/articles/s41598-026-36098-w/figures/3"
      }
    ],
    figure: {
      title: "How much runoff did the surviving trees help avoid?",
      text: "Researchers measured the same 434 trees in both surveys and used i-Tree Eco to estimate annual avoided runoff. The bars show means per surviving tree in litres per year, converted from cubic metres. Trees lost between surveys are outside this comparison.",
      source: "Kasikam and colleagues · Scientific Reports, 2026, Table 1",
      url: "https://doi.org/10.1038/s41598-026-36098-w",
      bars: [
        { label: "2019", value: 190 },
        { label: "2024", value: 550 }
      ],
      unit: "L/tree/yr",
      maximum: 600
    }
  },
  "metro-manila": {
    gauge: {
      title: "Manila South Harbor · PSMSL 145",
      text: "The harbor gauge measures sea level relative to land in Manila Bay. The 1901–2024 series is 85% complete and carries a quality flag. The gauge moved in 2002. Check the station’s benchmark history and local land motion before comparing records with mapped elevations.",
      url: "https://psmsl.org/data/obtaining/stations/145.php",
      download: {
        title: "Monthly mean sea level · mm above Revised Local Reference, with flags",
        url: "https://psmsl.org/data/obtaining/rlr.monthly.data/145.rlrdata"
      }
    },
    datasets: [
      {
        title: "Manila tide gauge and links to higher-frequency observations",
        publisher: "IOC Sea Level Station Catalog · GLOSS station 73",
        url: "https://www.ioc-sealevelmonitoring.org/ssc/stationdetails.php?id=SSC-mani"
      },
      {
        title: "Find lidar terrain models and flood hazard maps",
        publisher: "University of the Philippines · LiPAD data portal",
        url: "https://lipad.dream.upd.edu.ph/"
      },
      {
        title: "Simulated Manila Bay storm tides and inundation to 2100",
        publisher: "Chai and colleagues · Typhoon Nesat simulations and model inputs",
        url: "https://doi.org/10.1016/j.oceaneng.2026.127378"
      }
    ],
    videos: [{
      title: "MMDA identifies priority sponge-city sites",
      publisher: "True Radyo · briefing coverage in Filipino, 2 September 2026",
      url: "https://www.youtube.com/watch?v=lOu8Vb0G3lY"
    }],
    imageLinks: [
      {
        title: "Remedios Circle before the project proposal",
        publisher: "RioHondo · Wikimedia Commons, uploaded in 2013, CC BY 3.0",
        url: "https://commons.wikimedia.org/wiki/File:Remedios_Circle_Manila.jpg"
      },
      {
        title: "Photographs from the Metro Manila project kickoff",
        publisher: "MMDA via Philippine Information Agency · March 2026",
        url: "https://pia.gov.ph/news/mmda-aiib-meet-for-sponge-city-project-vs-ncr-flooding/"
      }
    ],
    figure: {
      title: "How much farther could one storm flood by 2100?",
      text: "Researchers simulated Typhoon Nesat (2011) on the Metro Manila coast, then ran a similar storm with 2100 warming and sea-level rise. Bars show the percentage increase in flooded area from the historical simulation under two emissions pathways. The model describes regional coastal exposure and contains no sponge-city intervention.",
      source: "Chai and colleagues · Ocean Engineering, 2026, Table 5",
      url: "https://doi.org/10.1016/j.oceaneng.2026.127378",
      bars: [
        { label: "SSP2-4.5", value: 55 },
        { label: "SSP5-8.5", value: 67.4 }
      ],
      unit: "%",
      maximum: 70
    }
  },
  philadelphia: {
    gauge: {
      title: "Philadelphia · NOAA 8545240",
      text: "The gauge measures the tidal Delaware River. Verified six-minute levels begin in 1996 and hourly heights in 1989. Select a vertical datum such as mean lower low water (MLLW). The zoo rain gardens collect road runoff across the city near the Schuylkill.",
      url: "https://tidesandcurrents.noaa.gov/waterlevels.html?id=8545240",
      download: {
        title: "Download hourly heights, 1–7 Jan 2024 (CSV, UTC, m MLLW)",
        url: "https://api.tidesandcurrents.noaa.gov/api/prod/datagetter?station=8545240&product=hourly_height&begin_date=20240101&end_date=20240107&datum=MLLW&units=metric&time_zone=gmt&format=csv&application=SpongeCitiesStorymap"
      }
    },
    videos: [],
    imageLinks: [{
      title: "Installing a flume to measure inflow at the zoo rain garden",
      publisher: "Villanova Urban Stormwater Partnership · field photographs",
      url: "https://vusp.wordpress.com/2015/11/06/installation-process-of-h-flume-at-philadelphia-zoo-rain-garden/"
    }],
    figure: {
      title: "Two ways to estimate infiltration",
      text: "At the upstream zoo rain garden, the team compared the geometric mean of ten spot tests with the rate at which ponded water receded. Both estimates are converted from metres per second and rounded to whole millimetres per hour.",
      source: "Welker and colleagues · Water, 2025, Table 2",
      url: "https://www.mdpi.com/2073-4441/17/3/418",
      bars: [
        { label: "Spot tests", value: 89 },
        { label: "Ponded water", value: 170 }
      ],
      unit: "mm/h",
      maximum: 200
    }
  }
};
