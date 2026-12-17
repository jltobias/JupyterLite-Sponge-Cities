const stopInvestment = {
  auckland: {
    amount: 'NZ$25 million',
    label: 'Combined stream and park restoration through Walmsley and Underwood parks, reported at opening in July 2019',
    gdp: 'About 0.021% of Auckland regional GDP in the year ended March 2020',
    note: 'The comparison divides the whole project cost by one year of regional output, NZ$120.475 billion. The council’s opening announcement gives no annual payment schedule. The later Making Space for Water programme has its own budget.',
    url: 'https://ourauckland.aucklandcouncil.govt.nz/news/2019/07/auckland-mayor-thrilled-at-te-auaunga-transformation/'
  },
  'new-york': {
    amount: 'Over US$350 million',
    label: 'Staten Island Bluebelt investment, 2002–July 2010',
    gdp: 'About 0.0069% of New York City’s 2002–2010 GDP at the reported spending floor',
    note: 'NYC reported cumulative investment in Bluebelts across Staten Island. The comparison uses the five boroughs’ combined output over nine full calendar years, including the rest of 2010. The city gave no separate cost for the monitored wetland.',
    url: 'https://www.nyc.gov/html/dep/html/press_releases/10-73pr.shtml'
  },
  melbourne: {
    amount: 'Over A$5.5 million',
    label: 'Catchment project funding, 2007–October 2019',
    gdp: 'No matched expenditure-to-GDP ratio',
    note: 'The project reported funding for research and retrofits without an annual spending breakdown. For scale, the funding floor equals about 0.0014% of Greater Melbourne’s later FY2020/21 output. A citywide spending total was unavailable in the project record.',
    url: 'https://www.yarraranges.vic.gov.au/files/assets/public/webdocuments/build-develop/build-develop-other/c176_-_expert_witness_statement_-_christopher_walsh_-_stormwater.pdf#page=12'
  },
  tucson: {
    amount: 'US$410,531 in bond proceeds spent',
    label: 'Rincon Heights Street Revitalization, completed 2009',
    gdp: 'About 0.00123% of Pima County’s 2009 GDP',
    note: 'The audit covers the street project, including traffic calming. The state also awarded US$103,240 for neighborhood education and demonstrations. Tucson’s later citywide green stormwater fund spent US$1.45 million in FY2022/23.',
    url: 'https://www.azauditor.gov/sites/default/files/2023-11/Pima_Cty_Gen_Obl_Bd_Programs_Jan_2013.pdf#page=48'
  },
  harbin: {
    amount: 'About €6.8 million',
    label: 'Implied cost of Qunli park, completed 2011',
    gdp: 'About 0.014% of Harbin’s 2011 GDP',
    note: 'The designer reported €20 per square meter across 340,000 m². The comparison converts this estimate at the 2011 average exchange rate. Payment records and a citywide adaptation total were unavailable in the sources reviewed.',
    url: 'https://www.arquitectes.cat/iframes/paisatge/fitxa/8020'
  },
  singapore: {
    amount: 'S$76 million',
    label: 'Joint river and park project, October 2009–March 2012',
    gdp: '0.0090% of Singapore’s GDP over those ten quarters',
    note: 'PUB reports the cost of the whole project. For a broader comparison, city-state capital spending on drainage and ABC Waters totaled S$165.7 million in FY2023/24, or 0.024% of GDP that year. This includes conventional drainage.',
    url: 'https://www.pub.gov.sg/-/media/PUB/PDF/managingUrbanRunoff.pdf#page=41'
  },
  rotterdam: {
    amount: '€4.5 million',
    label: 'Benthemplein public square and water storage, completed 2013',
    gdp: '0.0078% of Groot-Rijnmond’s 2013 GDP',
    note: 'The capital cost includes the public space and drainage works. The GDP figure covers the wider Rotterdam region. Separate annual payments and total citywide adaptation spending were unavailable in the project account.',
    url: 'https://www.stowa.nl/sites/default/files/assets/PUBLICATIES/Publicaties%202014/STOWA%202014-29.pdf#page=69'
  },
  bangkok: {
    amount: 'THB899 million budget',
    label: 'Chulalongkorn University Centenary Park and Road, opened 2017',
    gdp: 'Combined budget equivalent to 0.0179% of Bangkok’s 2017 gross provincial product',
    note: 'The university reported one construction budget for the park and road. Final payments and the share for water-management features remain unknown. The comparison uses output inside Bangkok’s administrative boundary.',
    url: 'https://www.pmcu.co.th/wp-content/uploads/2018/01/2016-2017-web.pdf#page=22'
  },
  philadelphia: {
    amount: 'US$357,687',
    label: 'Zoo-area Green Streets construction, completed 2013',
    gdp: '0.00036% of Philadelphia’s 2013 GDP',
    note: 'The project combined gardens, trenches and planters. Its two rain gardens have no separate published price in the project ledger. Across the city, the water department reported about US$436 million in cumulative capital spending under its consent order by June 2024, including conventional works.',
    url: 'https://water.phila.gov/wp-content/uploads/files/FY19_MS4_CSO_withAppendices.pdf#page=152'
  },
  'sao-carlos': {
    amount: 'Campus cost unreported',
    label: 'University of São Paulo bioretention basin',
    gdp: 'Campus share of municipal GDP unknown',
    note: 'For a separate comparison, the city reported R$3.1 million invested in its Travessa 8 flood reservoir, equivalent to 0.020% of São Carlos’s 2022 GDP. The municipal report covers that reservoir alone.',
    url: 'https://saocarlos.sp.gov.br/index.php/noticias-2022/176152-piscinao-da-travessa-8-e-servicos-de-drenagem-evitam-enchente-na-baixada-do-mercado-municipal.html'
  },
  kigali: {
    amount: 'RWF 6.33 billion',
    label: 'Investment recorded by Rwanda’s environment authority for the 2016–2021 project',
    gdp: 'Project investment as a percentage of Kigali’s GDP is unavailable',
    note: 'The Rwanda Green Fund reported RWF 4.5 billion at opening. The two sources describe the same park and give no reconciliation or annual payments. A city GDP series covering the project period would also be needed to compute a matched ratio.',
    url: 'https://www.rema.gov.rw/our-work-1/projects/ldcf-iii-5'
  },
  beira: {
    amount: 'About €15.8 million',
    label: 'Chiveve river and tidal outlet, first phase',
    gdp: 'About 0.59% of Sofala Province’s combined 2015–2016 GDP',
    note: 'The phase-one cost includes €13 million in German financing. The comparison uses provincial output during the two construction years, converted at annual mean exchange rates. Annual payments and a matching city GDP series were unavailable. The later park had separate financing.',
    url: 'https://www.kfw-entwicklungsbank.de/ipfz/Projektdatenbank/Massnahmen-zur-Klimaanpassung-in-Beira-29965'
  },
  wuxi: {
    amount: 'About CNY730 million for the Liangxi River corridor',
    label: '6.5 km riverfront upgrade, opened September 2023',
    gdp: 'About 0.047% of Wuxi’s 2023 GDP for the corridor upgrade',
    note: 'The operator’s figure covers stormwater works, planting, paths and public amenities. The biodiversity study covered 58 projects in a larger area. Their combined expenditure and share of GDP remain unknown.',
    url: 'https://www.wxuidc.com/doc/2026/02/13/37.shtml'
  },
  'metro-manila': {
    amount: 'US$180 million estimated cost',
    label: 'Proposed Metro Manila Sponge City Project, November 2026 concept review',
    gdp: 'The proposed total is equivalent to 0.118% of Metro Manila’s 2025 GDP at the 2025 average exchange rate. Actual expenditure is unknown.',
    note: 'The plan allocates US$150 million to proposed AIIB financing and US$30 million to the Philippine government. It covers green and conventional works, engineering and operating systems. AIIB anticipated a financing decision in 2027.',
    url: 'https://www.aiib.org/en/projects/details/2026/_download/Philippines/Initial-PSI-P001106-Philippines-Metro-Manila-Sponge-City_SEC_Updated.pdf#page=3'
  },
  'cape-town': {
    amount: 'R667,000',
    label: 'School Pond retrofit capital cost, completed 2021',
    gdp: 'About 0.00012% of Cape Town’s reported 2021 economic output',
    note: 'The research team reported construction cost and valued ten years of maintenance separately. The ratio compares the capital cost with one year of metro output. The available figures do not establish citywide recharge spending.',
    url: 'https://doi.org/10.3390/w17020145'
  }
};
