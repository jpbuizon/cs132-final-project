import { ArrowRight, CalendarClock, IceCream, Sheet, Table2Icon, TableIcon, Triangle } from "lucide-react"
import Link from "next/link";
import Image from "next/image";

export default function PortfolioPage() {
  return (
    <main className="font-sans leading-relaxed text-white">
      {/* Navbar */}
      <div className="relative flex flex-row sticky top-0 w-full h-[64px] gap-2 px-4 md:px-12 z-[100] items-center bg-black/[25%] backdrop-blur-lg border border-solid border-x-0 border-t-0 border-b-[1px] shadow-sm border-border justify-between">
        <div className="flex flex-row gap-2 items-center">
          <div className="rounded-full p-[6px] bg-highlight/[20%]"><IceCream className="-rotate-45" /></div>
          <span>Cornetto</span>
        </div>

        <div className="w-fit flex flex-row items-center text-nowrap text-sm gap-4">
          <div className="group flex flex-col w-fit">
            <Link href="#overview" className="hover:text-highlight/[80%] transition-basic">Project Overview</Link>
            <div className="h-[1px] w-0 transition-basic group-hover:w-full group-hover:bg-highlight/[80%] bg-foreground" />
          </div>

          <div className="group flex flex-col w-fit">
            <Link href="#data" className="hover:text-highlight/[80%] transition-basic">Dataset</Link>
            <div className="h-[1px] w-0 transition-basic group-hover:w-full group-hover:bg-highlight/[80%] bg-foreground" />
          </div>

          <div className="group flex flex-col w-fit">
            <Link href="#eda" className="hover:text-highlight/[80%] transition-basic">EDA</Link>
            <div className="h-[1px] w-0 transition-basic group-hover:w-full group-hover:bg-highlight/[80%] bg-foreground" />
          </div>

          <div className="group flex flex-col w-fit">
            <Link href="#hypotest" className="hover:text-highlight/[80%] transition-basic">Hypotheses Testing</Link>
            <div className="h-[1px] w-0 transition-basic group-hover:w-full group-hover:bg-highlight/[80%] bg-foreground" />
          </div>

          <div className="group flex flex-col w-fit">
            <Link href="#discussion" className="hover:text-highlight/[80%] transition-basic">Results & Discussion</Link>
            <div className="h-[1px] w-0 transition-basic group-hover:w-full group-hover:bg-highlight/[80%] bg-foreground" />
          </div>

          <div className="group flex flex-col w-fit">
            <Link href="#AboutUs" className="hover:text-highlight/[80%] transition-basic">About Us</Link>
            <div className="h-[1px] w-0 transition-basic group-hover:w-full group-hover:bg-highlight/[80%] bg-foreground" />
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="relative h-[100vh] w-full flex flex-col md:items-center gap-2 justify-center pb-32 px-4 md:px-12">
        {/* Grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #9cafb7 1px, transparent 1px), linear-gradient(to bottom, #9cafb7 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />

        <span className="rounded-full w-fit px-4 py-1 text-sm bg-highlight/[5%] border border-solid border-border">SDG 8: Decent Work and Economic Growth</span>
        <span className="text-4xl md:text-7xl font-black font-mono md:text-center">&quot;Hanggang saan aabot ang <span className="text-highlight">20 pesos</span> mo?&quot;</span>
        <span className="mt-4 text-xl md:text-2xl tracking-wide">Regional CPI Analysis from 2018 to 1st Quarter 2026</span>

      </div>

      {/* Overview Section */}
      <section className="relative mb-12 px-4 md:px-12 py-4">
        <div className="absolute -top-[72px]" id="overview" />
        <h2 className="text-4xl font-black mb-4 border-b-1 border-border pb-2">
          Overview
        </h2>

        <div className="grid grid-cols-1 gap-6 mt-6">
          <div className="flex flex-col items-center w-full gap-2">
            <div className="relative w-full h-[256px] overflow-clip rounded-xl">
              <Image
                alt="cornetto image"
                src="/cs132-final-project/cornetto.jpg"
                fill objectFit="cover" />
            </div>
            <div className="text-sm text-foreground/[50%] flex flex-row items-center gap-1">Image from
              <Link className="text-highlight group flex flex-col w-fit mt-1" href="https://www.selectaphilippines.com/our-brands/cornetto.html" target="_blank">
                Selecta's Website
                <div className="h-[1px] w-0 transition-basic group-hover:w-full bg-highlight/[80%]" />
              </Link>
            </div>

          </div>
          <div className="flex flex-col gap-2">
            <h3 className="text-xl font-bold">Background</h3>
            <p className="mb-4 ">
              Every year, the cost of commodities in the Philippines seems to get higher and higher. The "Cornetto" ice cream which was once well-known for its tagline of "Saan aabot ang 20 pesos mo? (How much can your 20 pesos buy?)" is now currently (as of December 2026) 30 pesos or more depending on where it is being sold. This increase in prices comes naturally due to inflation, but due to the geographic separation (i.e. physical distance) of the Philippine regions it may not happen at the same time across different regions.
            </p>
            <p className="mb-4 ">
              The Consumer Price Index (CPI) serves as a helpful measure of the average retail prices of different commodities purchased by Filipino households. It serves as an indicator of how much prices of goods and services have increased or decreased based on a reference period. This reference period is known as the base year which in the case of this project is 2018.
            </p>
            <p className="mb-4 ">
              This project aims to explore the CPI data obtained from the Philippine Statistics Authority (PSA) and determine if a statistially significant difference exists geographically and/or temporally for CPI percent change (i.e. inflation) across different Philippine regions.
            </p>

          </div>
        </div>




        <h3 className="text-xl font-bold mt-6 mb-2">Research Questions</h3>
        <p className="mb-4 ">
          The following are the questions that we aim to answer through our exploration of the Philippine Statistics Authority (PSA) data:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
          <div className="bg-blue/[2%] p-6 rounded-xl border border-blue flex flex-col gap-2 pt-4 items-center h-full"><span className="text-blue">RQ 1</span>Which Philippine regions have significantly different CPI percent change (e.g. highest and lowest)?</div>
          <div className="bg-yellow/[2%] p-6 rounded-xl border border-yellow flex flex-col gap-2 pt-4 items-center h-full"><span className="text-yellow">RQ 2</span>Which commodity groups have significantly differing CPI percent change (e.g. highest and lowest)?</div>
          <div className="bg-orange/[2%] p-6 rounded-xl border border-orange flex flex-col gap-2 pt-4 items-center h-full"><span className="text-orange">RQ 3</span>Are there recurring seasonal patterns of prices of particular commodity groups?</div>
          <div className="bg-highlight/[2%] p-6 rounded-xl border border-highlight flex flex-col gap-2 pt-4 items-center h-full"><span className="text-highlight">RQ 4</span>Which time periods have significantly different CPI percent change (e.g. highest and lowest)?</div>
        </div>

        <h3 className="text-xl font-bold mt-12 mb-2">Research Objectives</h3>
        <p className="mb-3 ">
          To address these questions, this study will analyze historical monthly CPI data extracted from national statistical repositories using statistical analysis and exploratory data modeling. The core objectives are:
        </p>


        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
          <div className="bg-blue/[2%] p-6 rounded-xl border border-blue flex flex-col gap-2 pt-4 items-center h-full"><span className="text-blue">RO 1</span>Determine if geographic location is a significant factor for CPI percent change (if so, classify regions).</div>
          <div className="bg-yellow/[2%] p-6 rounded-xl border border-yellow flex flex-col gap-2 pt-4 items-center h-full"><span className="text-yellow">RO 2</span>Determine if commodity groups have significantly different CPI percent change (if so, classify commodity groups).</div>
          <div className="bg-orange/[2%] p-6 rounded-xl border border-orange flex flex-col gap-2 pt-4 items-center h-full"><span className="text-orange">RO 3</span>Determine if there are recurring seasonal patterns in the prices of certain commodity groups.</div>
          <div className="bg-highlight/[2%] p-6 rounded-xl border border-highlight flex flex-col gap-2 pt-4 items-center h-full"><span className="text-highlight">RO 4</span>Pinpoint the specific time periods corresponding to the fastest and slowest CPI percent change.</div>
        </div>

        <h3 className="text-xl font-bold mt-12 mb-2">Hypotheses</h3>
        <p className="mb-3 ">
          Given the research questions and objectives above, the following are the null and althernative hypotheses we will be using for each question/objetive:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-blue/[2%] p-6 rounded-xl border border-blue flex flex-col gap-2">
            <p><strong className="text-blue">Hypothesis 1 (Geographic Difference):</strong></p>
            <p className="border-b-2 pb-2 border-blue border-dashed"><strong>H₀:</strong> There is no difference between the CPI rates of change across different Philippine regions.</p>
            <p><strong>H₁:</strong> There are significant differences in the CPI rates of change across different Philippine regions.</p>
          </div>

          <div className="bg-yellow/[2%] p-6 rounded-xl border border-yellow flex flex-col gap-2">
            <p><strong className="text-yellow">Hypothesis 2 (Commodity Differences):</strong></p>
            <p className="border-b-2 pb-2 border-yellow border-dashed"><strong>H₀:</strong> There is no difference in commodity group CPI rates of change across Philippine Regions.</p>
            <p><strong>H₁:</strong> There are significant differences in commodity group CPI rates of change across Philippine Regions.</p>
          </div>

          <div className="bg-orange/[2%] p-6 rounded-xl border border-orange flex flex-col gap-2">
            <p><strong className="text-orange">Hypothesis 3 (Seasonality):</strong></p>
            <p className="border-b-2 pb-2 border-orange border-dashed"><strong>H₀:</strong> There are no recurring seasonal patterns in commodity group CPI prices across Philippine Regions.</p>
            <p><strong>H₁:</strong> There are recurring seasonal patterns in commodity group CPI prices across Philippine Regions.</p>
          </div>


          <div className="bg-highlight/[2%] p-6 rounded-xl border border-highlight flex flex-col gap-2">
            <p><strong className="text-highlight">Hypothesis 4 (Temporal Difference):</strong></p>
            <p className="border-b-2 pb-2 border-highlight border-dashed"><strong>H₀:</strong> There are no time periods of significantly different rates of change for CPI.</p>
            <p><strong>H₁:</strong> There are time periods of significantly different rates of change for CPI.</p>
          </div>

        </div>
      </section>

      {/* Data Section */}
      <section className="relative mb-12 px-4 md:px-12 py-4">
        <div className="absolute -top-[72px]" id="data" />
        <h2 className="text-4xl font-black mb-4 border-b-1 border-border pb-2">
          Data Collection Process
        </h2>

        <h3 className="text-xl font-bold mt-4 mb-2">Dataset Description</h3>
        <ul className="list-disc pl-6 mb-4  space-y-2">
          <li><strong>Source:</strong> OpenStat — Philippine Statistics Authority (PSA): <br />
            <Link className="text-highlight flex flex-col mt-1 w-fit group" href="https://openstat.psa.gov.ph/PXWeb/pxweb/en/DB/DB__2M__PI__CPI__2018NEW/0012M4ACP22.px/?rxid=a6eb961d-8f12-4e20-bc79-2e2e7f502126" target="_blank">Consumer Price Index for All Income Households by Commodity Group
              <div className="h-[1px] w-0 transition-basic group-hover:w-full bg-highlight/[80%]" />
            </Link></li>
          <li><strong>Temporal Scope:</strong> January 2018 to 1st Quarter 2026</li>
          <li><strong>Base Year:</strong> 2018 = 100</li>
          <li><strong>Shape:</strong> 29,120 rows x 5 columns</li>
          <li><strong>Commodity Types:</strong> 13</li>
          <li><strong>Regions:</strong> 18</li>
        </ul>

        <h3 className="text-xl font-bold mt-4 mb-2">PSA Collection Methodology & Sampling</h3>
        <ul className="list-disc pl-6 mb-4 space-y-2">
          <li>
            <strong>Market Basket Selection:</strong> PSA tracks a specific "market basket" of goods and services that are regularly consumed by average households and consistently available in the target area.
          </li>
          <li>
            <strong>Price Collectors:</strong> Field personnel gather prices directly from sample retail outlets using an Android-based Computer-Assisted Personal Interviewing (CAPI) app.
          </li>
          <li>
            <strong>Collection Timing (NCR):</strong> To maintain a reasonable degree of consistency, data gathering targets the time of day when most household marketing is done, usually before 10:00 AM.
          </li>
          <li>
            <strong>Collection Timing (Provincial Areas):</strong> Data is collected twice a month (1st–5th and 15th–17th days). The first phase gathers six price quotes, while the second gathers two.
          </li>
          <li>
            <strong>Validation and Processing:</strong> The collected data undergoes multiple validation stages involving provincial, regional, and central PSA offices.
          </li>
        </ul>

        <h3 className="text-xl font-bold mt-4 mb-2">Data Structure</h3>
        <p className="mb-4 ">
          The extracted dataset contains multi-index time-series rows organized by geographic location (e.g. National, per region, Areas Outside NCR) and commodity breakdown (e.g. All Items, Food and Non-Alcoholic Beverages, Financial Services, etc.) across monthly intervals.
        </p>

        <h3 className="text-xl font-bold mt-4 mb-2">Pre-Processing</h3>

        <div className="flex flex-row flex-wrap items-center w-full justify-center gap-8 my-8 max-w-3xl mx-auto">
          <div className="flex flex-col items-center">
            <Image src="/cs132-final-project/psa.png" width={40} height={40} alt='' objectFit="contain" />
            <span>Original Dataset</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <ArrowRight />
            <span className="text-xs">Download</span>
          </div>
          <div className="flex flex-col items-center">
            <Sheet size={32} />
            <span>Raw Dataset</span>
          </div>


          <div className="flex flex-col items-center gap-1">
            <ArrowRight />
            <span className="text-xs">Clean</span>
          </div>
          <div className="flex flex-col items-center">
            <TableIcon size={32} />
            <span>Wide Dataset</span>
          </div>

          <div className="flex flex-col items-center gap-1">
            <ArrowRight />
            <span className="text-xs">Separate by date</span>
          </div>

          <div className="flex flex-col items-center">
            <Table2Icon size={32} />
            <span>Long Dataset</span>
          </div>

          <div className="flex flex-col items-center gap-1">
            <ArrowRight />
            <span className="text-xs">CPI pct_change</span>
          </div>


          <div className="flex flex-col items-center">
            <Triangle size={32} />
            <span>Dataset with Velocity</span>
          </div>



        </div>
        <p className="mb-4 ">
          To preprocess the data, column names were cleaned ("."s were removed) and the dataset was transformed from a wide dataset to a long dataset by creating a new column for Date and having each individual CPI value mapped to the unique 3-tuple (Geolocation, Commodity Description, Date). A derived feature (<i className="text-orange">Inflation_Velocity_Pct</i>) was calculated as the CPI percent change using the <i className="text-orange">pct_change</i> pandas function.
        </p>


        <div className="mb-4 flex flex-row gap-1 items-center">
          The full dataset extracted from PSA OpenStat is structured in the linked <Link target="_blank" className="group text-highlight flex flex-col mt-1 w-fit gap-0" href="https://docs.google.com/spreadsheets/d/1y2uXdRVz_6OgY_Tpw0D_Xo4CNo-W4QW6uuOzUe6kRF8/edit?usp=sharing">Google Sheet
            <div className="h-[1px] w-0 transition-basic group-hover:w-full bg-highlight/[80%]" />
          </Link>.
        </div>

        <iframe className="w-full h-[70vh]" src="https://docs.google.com/spreadsheets/d/e/2PACX-1vRqfwWoGccUkJqrafQJR9hxblTia0VoJ-_6lzZ5nAGk4ejiMHgnFy7Pqnc9wpBLuAJGHyrCw1Xh8leN/pubhtml?widget=true&amp;headers=false"></iframe>

      </section>


      {/* EDA Section */}
      <section className="relative mb-12 px-4 md:px-12 py-4">
        <div className="absolute -top-[72px]" id="eda" />
        <h2 className="text-4xl font-black mb-4 border-b-1 border-border pb-2">
          Exploratory Data Analysis
        </h2>

        <p className="mb-3">In this section, data visualizations were created for each research question using the preprocessed dataset. These visualizations helped in our explanation of our results in the Hypotheses Testing section.</p>

        {/* Research Question 1 */}
        <div className="mb-10">
          <h3 className="text-xl font-bold mb-4 ">
            RQ1: Which Philippine regions have the highest and lowest rates of change in CPI?
          </h3>
          <div className="flex flex-row w-full gap-6">
            <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm mb-6">
              <h4 className="text-lg font-medium mb-2 text-center ">
                Monthly Inflation Velocity (CPI % Change) - Selected Individual Regions (2018-2026)
              </h4>
              <div className="w-full relative h-[300px]">
                <Image
                  src="/cs132-final-project/rq1-line-chart.jpg"
                  alt="Line chart showing monthly inflation velocity across regions"
                  fill
                  objectFit="contain"
                />
              </div>
              <p className="text-sm text-gray-500 mt-3 text-center">
                Figure 1: Time-series analysis of month-over-month CPI percentage changes across administrative regions.
              </p>
            </div>

            <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
              <h4 className="text-lg font-medium mb-2 text-center ">
                Top 5 Highest and Lowest Regions by Average MoM Inflation Velocity
              </h4>

              <div className="w-full relative h-[300px]">
                <Image
                  src="/cs132-final-project/rq1-bar-chart.jpg"
                  alt="Line chart showing monthly inflation velocity across regions"
                  fill
                  objectFit="contain"
                />
              </div>
              <p className="text-sm text-gray-500 mt-3 text-center">
                Figure 2: A horizontal bar chart highlighting the geographic areas with the most and least volatile average inflation velocities.
              </p>
            </div>
          </div>
        </div>

        {/* Research Question 2 */}
        <div className="mb-10 mt-10">
          <h3 className="text-xl font-bold mb-4 ">
            RQ2: Which specific commodities have significantly differing CPI rates of change across Philippine regions?
          </h3>
          <div className="max-w-[800px]">

            <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
              <h4 className="text-lg font-medium mb-2 text-center ">
                Regional Inflation Drivers: Average MoM Velocity by Major Commodity Group
              </h4>

              <div className="w-full relative h-[300px]">
                <Image
                  src="/cs132-final-project/rq2-heatmap-drivers.jpg"
                  alt="Line chart showing monthly inflation velocity across regions"
                  fill
                  objectFit="contain"
                />
              </div>
              <p className="text-sm text-gray-500 mt-3 text-center">
                Figure 3: Heatmap illustrating which commodity groups (e.g., Food, Transport) act as the primary drivers of month-over-month inflation within specific regions.
              </p>
            </div>
          </div>
        </div>

        {/* Research Question 3 */}
        <div className="mb-10 mt-10">
          <h3 className="text-xl font-bold mb-4 ">
            RQ3: Are there recurring seasonal patterns of prices of particular commodity groups?
          </h3>

          <div className="grid grid-cols-2 gap-6">
            <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
              <h4 className="text-lg font-medium mb-2 text-center ">
                Seasonality Heatmap: Average Monthly Inflation Velocity by Commodity Group
              </h4>


              <div className="w-full relative h-[300px]">
                <Image
                  src="/cs132-final-project/rq3-heatmap-seasonality.jpg"
                  alt="Line chart showing monthly inflation velocity across regions"
                  fill
                  objectFit="contain"
                />
              </div>
              <p className="text-sm text-gray-500 mt-3 text-center">
                Figure 4: Average MoM % change organized by calendar month to identify recurring seasonal price spikes across different commodity groups.
              </p>
            </div>

            <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
              <h4 className="text-lg font-medium mb-2 text-center ">
                Outlier-Resistant Seasonality Heatmap (Ordered by Seasonality Strength)
              </h4>


              <div className="w-full relative h-[300px]">
                <Image
                  src="/cs132-final-project/rq3-heatmap-seasonality-outlier.jpg"
                  alt="Line chart showing monthly inflation velocity across regions"
                  fill
                  objectFit="contain"
                />
              </div>
              <p className="text-sm text-gray-500 mt-3 text-center">
                Figure 5: A median-based seasonality heatmap that mitigates the effect of extreme outliers, sorted vertically from most seasonal to least seasonal commodity groups.
              </p>
            </div>
          </div>
        </div>

        {/* Research Question 4 */}
        <div className="mb-10 mt-10">
          <h3 className="text-xl font-bold mb-4 ">
            RQ4: Which time periods have the lowest and highest rates of change in CPI?
          </h3>

          <div className="grid grid-cols-1 gap-6">


            <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
              <h4 className="text-lg font-medium mb-2 text-center ">
                Inflation Velocity Extremes (Lowest and Highest 5 MoM Changes)
              </h4>

              <div className="w-full relative h-[600px]">
                <Image
                  src="/cs132-final-project/rq4-extremes-bar-chart.jpg"
                  alt="Line chart showing monthly inflation velocity across regions"
                  fill
                  objectFit="contain"
                />
              </div>
              <p className="text-sm text-gray-500 mt-3 text-center">
                Figure 7: Dual bar charts isolating the specific time periods (months/years) that recorded the highest and lowest inflation spikes, split between the national aggregate and global dataset extremes.
              </p>
            </div>
          </div>
        </div>

        {/* Nutshell Plot */}
        <div className="mb-12">
          <h3 className="text-xl font-bold mb-4 ">
            Nutshell Plot: Overall Distribution of Inflation Velocity
          </h3>

          <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
            <h4 className="text-lg font-medium mb-2 text-center ">
              Normality Test & Distribution overview
            </h4>

            <div className="w-full relative h-[600px]">
              <Image
                src="/cs132-final-project/nutshell-plot-updated.png"
                alt="Line chart showing monthly inflation velocity across regions"
                fill
                objectFit="contain"
              />
            </div>
            <p className="text-sm text-gray-500 mt-3 text-center">
              Figure 1 (Nutshell Plot): CPI % Change over time across multiple regions with annotated peak rates.
            </p>
          </div>
        </div>

      </section>


      {/* Hypotheses Testing Section */}
      <section className="relative mb-12 px-4 md:px-12 py-4">
        <div className="absolute -top-[72px]" id="hypotest" />
        <h2 className="text-4xl font-black mb-4 border-b-1 border-border pb-2">
          Hypotheses Testing
        </h2>
        <p className="mb-6 ">
          Due to the non-normal distribution of our inflation velocity data, we utilized the Kruskal-Wallis H-test (a non-parametric equivalent to ANOVA) across all hypotheses to determine statistical significance at an alpha level of 0.05.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Hypothesis 1 */}
          <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm flex flex-col">
            <h3 className="text-lg font-bold  mb-3">Hypothesis 1: Regional Variation</h3>
            <div className="text-sm  space-y-2 mb-4">
              <p><strong>H₀:</strong> There is no difference between the CPI rates of change across different Philippine regions.</p>
              <p><strong>H₁:</strong> There are significant differences in the CPI rates of change across different Philippine regions.</p>
            </div>
            <div className="bg-gray-50 p-3 rounded text-sm font-mono text-gray-800 flex-grow">
              <p>Test: Kruskal-Wallis H-test</p>
              <p>H-Statistic: 3.8930</p>
              <p>P-Value: 0.99991380</p>
            </div>
            <div className="mt-4 p-3 bg-red-50 border-l-4 border-red-500 text-red-700 font-medium text-sm">
              Verdict: Fail to reject H₀. No significant difference across regions.
            </div>
          </div>

          {/* Hypothesis 2 */}
          <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm flex flex-col">
            <h3 className="text-lg font-bold  mb-3">Hypothesis 2: Temporal Variation</h3>
            <div className="text-sm  space-y-2 mb-4">
              <p><strong>H₀:</strong> There are no time periods of significantly different rates of change for CPI.</p>
              <p><strong>H₁:</strong> There are time periods of significantly different rates of change for CPI.</p>
            </div>
            <div className="bg-gray-50 p-3 rounded text-sm font-mono text-gray-800 flex-grow">
              <p>Test: Kruskal-Wallis H-test (Grouped by Year)</p>
              <p>H-Statistic: 194.1263</p>
              <p>P-Value: 1.102e-37</p>
            </div>
            <div className="mt-4 p-3 bg-green-50 border-l-4 border-green-500 text-green-700 font-medium text-sm">
              Verdict: Reject H₀. There are time periods with significantly different rates of change.
            </div>
            {/* Dunn's Test Results for H2 */}
            <div className="mt-4 p-3 bg-purple-50 border border-purple-200 rounded text-sm text-purple-900">
              <p className="font-bold mb-2">Post-Hoc Analysis (Dunn's Test w/ Holm-Bonferroni correction):</p>
              <p className="text-xs mb-1">Significant temporal differences (adj. p &lt; 0.05) include:</p>
              <ul className="list-disc pl-5 text-xs space-y-1">
                <li><strong>2022</strong> vs. All other years (2018-2021, 2023-2026) (adj. p &le; 0.0001)</li>
                <li><strong>2018</strong> vs. 2019, 2020, 2021, 2023, 2024, 2025 (adj. p &lt; 0.02)</li>
                <li><strong>2026</strong> vs. 2019, 2020, 2024, 2025 (adj. p &lt; 0.02)</li>
              </ul>
            </div>
          </div>

          {/* Hypothesis 3 */}
          <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm flex flex-col">
            <h3 className="text-lg font-bold  mb-3">Hypothesis 3: Commodity Differences</h3>
            <div className="text-sm  space-y-2 mb-4">
              <p><strong>H₀:</strong> There is no difference in commodity group CPI rates of change across Philippine Regions.</p>
              <p><strong>H₁:</strong> There are significant differences in commodity group CPI rates of change across Philippine Regions.</p>
            </div>
            <div className="bg-gray-50 p-3 rounded text-sm font-mono text-gray-800 flex-grow">
              <p>Test: Kruskal-Wallis H-test (Top 10 Volatile Commodities)</p>
              <p className="mt-1">Significant Variations Found In:</p>
              <ul className="list-disc pl-5 mt-1 text-xs">
                <li>Restaurants & Accommodation (p = 1.13e-17)</li>
                <li>Recreation, Sport & Culture (p = 1.65e-16)</li>
                <li>Alcoholic Beverages & Tobacco (p = 4.42e-08)</li>
                <li>Health (p = 6.53e-08)</li>
                <li>Furnishings & Routine Maintenance (p = 3.65e-07)</li>
              </ul>
            </div>
            <div className="mt-4 p-3 bg-green-50 border-l-4 border-green-500 text-green-700 font-medium text-sm">
              Verdict: Reject H₀. There are significant differences in commodity group CPI rates of change across Philippine Regions.
            </div>
            {/* Dunn's Test Results for H3 */}
            <div className="mt-4 p-3 bg-purple-50 border border-purple-200 rounded text-sm text-purple-900">
              <p className="font-bold mb-2">Post-Hoc Analysis (Dunn's Test w/ Holm-Bonferroni correction):</p>
              <p className="text-xs mb-1">Pairwise regional differences by commodity group:</p>
              <ul className="list-disc pl-5 text-xs space-y-1">
                <li><strong>01 - Food and Non-Alcoholic Beverages:</strong> 0 statistically significant pairwise regional differences found.</li>
                <li><strong>02 - Alcoholic Beverages and Tobacco:</strong> Found 8 statistically significant pairwise regional differences.</li>
                <li><strong>03 - Clothing and Footwear:</strong> Found 34 statistically significant pairwise regional differences.</li>
                <li><strong>04 - Housing, Water, Electricity, Gas, and Other Fuels:</strong> 0 statistically significant pairwise regional differences found.</li>
                <li><strong>05 - Furnishings, Household Equipment and Routine Household Maintenance:</strong> Found 9 statistically significant pairwise regional differences.</li>
                <li><strong>06 - Health:</strong> Found 13 statistically significant pairwise regional differences.</li>
                <li><strong>07 - Transport:</strong> 0 statistically significant pairwise regional differences found.</li>
                <li><strong>08 - Information and Communication:</strong> 0 statistically significant pairwise regional differences found.</li>
                <li><strong>09 - Recreation, Sport and Culture:</strong> Found 29 statistically significant pairwise regional differences.</li>
                <li><strong>10 - Education Services:</strong> 0 statistically significant pairwise regional differences found.</li>
                <li><strong>11 - Restaurants and Accommodation Services:</strong> Found 32 statistically significant pairwise regional differences.</li>
                <li><strong>12 - Financial Services:</strong> 0 statistically significant pairwise regional differences found.</li>
                <li><strong>13 - Personal Care, and Miscellaneous Goods and Services:</strong> Found 14 statistically significant pairwise regional differences.</li>
              </ul>
            </div>
          </div>

          {/* Hypothesis 4 */}
          <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm flex flex-col">
            <h3 className="text-lg font-bold  mb-3">Hypothesis 4: Seasonality</h3>
            <div className="text-sm  space-y-2 mb-4">
              <p><strong>H₀:</strong> There are no recurring seasonal patterns in commodity group CPI prices across Philippine Regions.</p>
              <p><strong>H₁:</strong> There are recurring seasonal patterns in commodity group CPI prices across Philippine Regions.</p>
            </div>
            <div className="bg-gray-50 p-3 rounded text-sm font-mono text-gray-800 flex-grow">
              <p>Test: Kruskal-Wallis per Commodity Group</p>
              <p>Correction: Benjamini-Hochberg (FDR)</p>
              <p className="mt-1">Seasonally Significant Commodities:</p>
              <ul className="list-disc pl-5 mt-1 text-xs">
                <li>Food & Non-Alcoholic Beverages (adj. p = 0.0014)</li>
                <li>Education Services (adj. p = 0.0014)</li>
                <li>Recreation, Sport & Culture (adj. p = 0.0154)</li>
                <li>Health (adj. p = 0.0207)</li>
              </ul>
            </div>
            <div className="mt-4 p-3 bg-green-50 border-l-4 border-green-500 text-green-700 font-medium text-sm">
              Verdict: Partial Reject H₀. Significant recurring seasonal patterns exist, but only within specific commodity groups.
            </div>
            {/* Dunn's Test Results for H4 */}
            <div className="mt-4 p-3 bg-purple-50 border border-purple-200 rounded text-sm text-purple-900 max-h-64 overflow-y-auto">
              <p className="font-bold mb-2">Post-Hoc Analysis (Dunn's Test w/ Holm-Bonferroni correction):</p>
              <p className="text-xs mb-2">Significant monthly pairwise differences for seasonal commodities:</p>
              <ul className="list-disc pl-5 text-xs space-y-3">
                <li>
                  <strong>01 - Food & Non-Alcoholic Beverages:</strong> 4 significant monthly seasonal transitions found.
                  <ul className="list-[circle] pl-5 mt-1 space-y-1 text-purple-800">
                    <li>January vs. February (adj. p = 0.0021)</li>
                    <li>January vs. March (adj. p = 0.0027)</li>
                    <li>February vs. December (adj. p = 0.0348)</li>
                    <li>March vs. December (adj. p = 0.0429)</li>
                  </ul>
                </li>
                <li>
                  <strong>06 - Health:</strong> 2 significant monthly seasonal transitions found.
                  <ul className="list-[circle] pl-5 mt-1 space-y-1 text-purple-800">
                    <li>January vs. October (adj. p = 0.0208)</li>
                    <li>July vs. October (adj. p = 0.0047)</li>
                  </ul>
                </li>
                <li>
                  <strong>09 - Recreation, Sport and Culture:</strong> 1 significant monthly seasonal transition found.
                  <ul className="list-[circle] pl-5 mt-1 space-y-1 text-purple-800">
                    <li>February vs. March (adj. p = 0.0070)</li>
                  </ul>
                </li>
                <li>
                  <strong>10 - Education Services:</strong> 0 statistically significant monthly seasonal transitions found post-hoc (all adj. p &gt; 0.05).
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Discussion Section */}
      <section className="relative mb-12 px-4 md:px-12 py-4">
        <div className="absolute -top-[72px]" id="discussion" />
        <h2 className="text-4xl font-black mb-4 border-b-1 border-border pb-2">
          Results & Discussion
        </h2>
        <p>Discussion of results! To be done for final submission. Based off of the EDA and hypotheses testing.</p>
      </section>

      {/* About Us Section */}
      <section className="mb-12">
        <h2 className="text-4xl font-black mb-4 border-b-2 border-gray-200 pb-2">
          About Us
        </h2>
        <p className="mb-4 text-gray-700">
          We are <strong>Group Cornetto</strong>, a team of Computer Science students at the University of the Philippines Diliman collaborating on our CS 132 project, <em>Saan Aabot 20 PHP Mo? Regional CPI Analysis from 2018 to 1st Quarter 2026</em>, aligned with UN SDG 8: Decent Work and Economic Growth.
        </p>

        <div className="bg-gray-50 p-5 rounded-lg border border-gray-200" id="AboutUs">
          <h3 className="text-lg font-bold text-gray-900 mb-3">Team Members</h3>
          <ul className="list-disc pl-6 text-gray-700 space-y-1">
            <li>Bugaoan</li>
            <li>Buizon</li>
            <li>Calinawan</li>
            <li>Magpantay</li>
          </ul>
        </div>
      </section>

    </main>
  );
}