const stopResources = {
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
