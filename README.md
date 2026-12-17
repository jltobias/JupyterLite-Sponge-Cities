# Sponge Cities

![Original illustration of a rain-fed green city landscape](assets/sponge-cities-splash.svg)

[**Explore the live StoryMap**](https://jltobias.github.io/JupyterLite-Sponge-Cities/storymap/)

[Jupyter Book](https://jltobias.github.io/JupyterLite-Sponge-Cities/book/) · [JupyterLite Lab](https://jltobias.github.io/JupyterLite-Sponge-Cities/lite/lab/index.html?path=sponge-cities.ipynb) · [2D Maps](https://jltobias.github.io/JupyterLite-Sponge-Cities/storymap/?view=map) · [3D Maps](https://jltobias.github.io/JupyterLite-Sponge-Cities/explore/?view=3d) · [Globes](https://jltobias.github.io/JupyterLite-Sponge-Cities/explore/?view=globe) · [Data Visualizations](https://jltobias.github.io/JupyterLite-Sponge-Cities/storymap/?view=figures#bangkok)

## What is a Sponge City?

A sponge city designs its streets, parks and buildings to absorb, store and slowly release rainwater close to where it falls. A rain garden can collect runoff from a street and let it soak into the soil, where tree roots can reach it. During a downpour, a park can temporarily become a pond. Releasing that water gradually reduces the amount reaching storm drains at once and can ease local flooding.

China made “sponge city” the name of a national programme. Related approaches include Singapore’s Active, Beautiful, Clean Waters programme and Australia’s water-sensitive urban design. [Research background and terminology](REFERENCES.md#principles-and-policy)

## Explore the tour

Follow stormwater from the street to the watershed through fifteen stops on six continents. In Tucson, residents turned parts of two streets into rainwater basins. In Wuxi, field researchers asked which plants grew in newly built rain gardens. Metro Manila shows an earlier stage of decision-making, when project sites and financing are still under review.

The tour opens with the first field note and its references. Select a place on the timeline, open a city link below, or use **Previous** and **Next** beneath the story. The address follows the selected city, so you can share a stop or revisit it with the browser’s Back button. The resource tab stays open as you change cities.

**Project initiation** orders stops by the milestone named in their field note. **Policy milestone** follows dated laws and programmes. **Study publication** follows the release of the selected research. São Carlos, for example, enacted a stormwater reservoir law in 2003, and the campus basin was documented in operation by 2015. The steps have equal spacing. On the Map tab, select **Through [year]** to see the cities reached by that date in the current order.

| Timeline year | Stop | Documented milestone |
| --- | --- | --- |
| 1997 | [New York, United States](storymap/index.html#new-york) | First Bluebelt construction contract for Richmond Creek. The first outlet basin was completed in 1998. |
| 2004 | [Melbourne, Australia](storymap/index.html#melbourne) | Works scoped for Little Stringybark Creek. Pilot funding arrived in 2008 and household installations began in 2009. |
| 2006 | [Tucson, United States](storymap/index.html#tucson) | Rincon Heights residents proposed planted curb extensions. The county approved the project in 2007 and crews installed the extensions in 2008–2009. |
| 2007 | [Singapore](storymap/index.html#singapore) | Planning began for the Kallang River redevelopment at Bishan Park. The restored park opened in 2012. |
| 2009 | [Harbin, China](storymap/index.html#harbin) | Design began for Qunli Stormwater Park, ahead of the national pilot programme. |
| 2011 | [Rotterdam, Netherlands](storymap/index.html#rotterdam) | Site design began at Benthemplein. The water square opened in 2013. |
| 2012 | [Bangkok, Thailand](storymap/index.html#bangkok) | Chulalongkorn University held the Centenary Park design competition. The park opened in 2017. |
| 2012 | [Beira, Mozambique](storymap/index.html#beira) | Design consultancy for the Chiveve River project awarded in December. Work on the river and tidal outlet began in 2015. The riverside park opened in 2020. |
| 2012 | [Kigali, Rwanda](storymap/index.html#kigali) | Feasibility study completed for Nyandungu wetland. Restoration ran from 2016 to 2021, and the park opened in 2022. |
| 2013 | [Philadelphia, United States](storymap/index.html#philadelphia) | Rain gardens installed at Philadelphia Zoo’s Giraffe parking lot. |
| 2014 | [Auckland, New Zealand](storymap/index.html#auckland) | Design began for the restoration of Te Auaunga through Walmsley and Underwood parks. Construction started in late 2016 and the formal opening was in July 2019. |
| 2015 | [São Carlos, Brazil](storymap/index.html#sao-carlos) | Campus bioretention basin documented in operation. |
| 2019 | [Cape Town, South Africa](storymap/index.html#cape-town) | The Mitchells Plain living lab began. Its detention pond was retrofitted in 2021. |
| 2020 | [Wuxi, China](storymap/index.html#wuxi) | Start of the 2020–2023 retrofit period studied in the Liangxi River catchment. Wuxi issued its municipal sponge-city guidance in 2016. |
| 2026 | [Metro Manila, Philippines](storymap/index.html#metro-manila) | Project scoping began in March. AIIB recorded concept review on 4 November. The financing and works are proposed. |

**Map** locates each project or its surrounding locality. **References** links the studies behind the field note. **Data** identifies the milestone, observation scale, and relevant water-level records. **Images** and **Videos** credit their publishers. **Figures** compares values within a study where the units and scope match. **Investment** identifies the reporting boundary and any defensible GDP denominator.

On the **3D map**, height represents the year of a project, policy or study. On the **globe**, rotate the Earth or choose a city to find its field note. The **JupyterLite Lab** notebook lets you compare the dates and calculate distances between the same fifteen locations. Its Python kernel downloads on first use.

## Research guides

- The [literature review and source register](REFERENCES.md) brings together field monitoring, modelling, policy, ecology, finance and participation. It includes [a comparison of plant diversity and dry-season water supply](REFERENCES.md#plant-diversity-and-water-supply-across-climates), [Arup’s comparison of 14 urban centres](REFERENCES.md#urban-absorbency-across-14-cities) and [studies of flooding, sanitation and health](REFERENCES.md#public-health-flooding-and-sanitation).
- The [coastal data guide](COASTAL_DATA.md) pairs each stop with a tide gauge where hydrologically relevant, or with inland observations. It traces terrain, tide and surge sources from the supplied presentation and describes how to compare sea-level scenarios from 2020 to 2100.
- The [investment guide](INVESTMENT.md) documents the currencies, periods and geographic scopes behind project costs, programmes and GDP comparisons.

## Preview and publication

Open [storymap/index.html](storymap/index.html) in a browser to run the interactive tour directly from disk. Maps, bundled photographs and charts work offline. The hosted tour can play supported YouTube films in the Videos tab. Each film also links to the publisher. The HTML contains readable field notes when JavaScript is disabled.

To preview the maps, book and browser lab together, run these commands from the repository root with Python 3.13.

```sh
python -m pip install -r requirements.txt
python scripts/build_site.py
python scripts/build_book.py
python scripts/build_lite.py
python -m http.server 8000 --bind 127.0.0.1 --directory _site
```

Open the [local StoryMap](http://127.0.0.1:8000/storymap/), [book](http://127.0.0.1:8000/book/), or [lab notebook](http://127.0.0.1:8000/lite/lab/index.html?path=sponge-cities.ipynb). The Markdown guides supply the book chapters. The field notes supply the locations and dates for the maps and the notebook.

The [Pages workflow](https://github.com/jltobias/JupyterLite-Sponge-Cities/blob/main/.github/workflows/deploy-pages.yml) builds and publishes these files when changes reach `main`.

## Contributing

Research leads, new cases and corrections are welcome through [GitHub issues](https://github.com/jltobias/JupyterLite-Sponge-Cities/issues). For a new stop, include a source for the project date, a site-specific study, an approximate location and evidence of the rights for any media. The original splash illustration is released under CC0. The locator and photographs have separate credits in the source register. [Artwork and asset credits](REFERENCES.md#data-maps-and-image-credits)
