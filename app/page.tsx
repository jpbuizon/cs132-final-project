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
            <Link href="#ml" className="hover:text-highlight/[80%] transition-basic">Clustering</Link>
            <div className="h-[1px] w-0 transition-basic group-hover:w-full group-hover:bg-highlight/[80%] bg-foreground" />
          </div>

          <div className="group flex flex-col w-fit">
            <Link href="#aboutus" className="hover:text-highlight/[80%] transition-basic">About Us</Link>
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
          <div className="bg-yellow/[2%] p-6 rounded-xl border border-yellow flex flex-col gap-2 pt-4 items-center h-full"><span className="text-yellow">RQ 2</span>Which commodity groups have significantly differing CPI percent change across Philippine regions (e.g. highest and lowest)?</div>
          <div className="bg-orange/[2%] p-6 rounded-xl border border-orange flex flex-col gap-2 pt-4 items-center h-full"><span className="text-orange">RQ 3</span>Are there recurring seasonal patterns of prices of particular commodity groups?</div>
          <div className="bg-highlight/[2%] p-6 rounded-xl border border-highlight flex flex-col gap-2 pt-4 items-center h-full"><span className="text-highlight">RQ 4</span>Which time periods have significantly different CPI percent change (e.g. highest and lowest)?</div>
        </div>

        <h3 className="text-xl font-bold mt-12 mb-2">Research Objectives</h3>
        <p className="mb-3 ">
          To address these questions, this study will analyze historical monthly CPI data extracted from national statistical repositories using statistical analysis and exploratory data modeling. The core objectives are:
        </p>


        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
          <div className="bg-blue/[2%] p-6 rounded-xl border border-blue flex flex-col gap-2 pt-4 items-center h-full"><span className="text-blue">RO 1</span>Determine if geographic location is a significant factor for CPI percent change (if so, classify regions).</div>
          <div className="bg-yellow/[2%] p-6 rounded-xl border border-yellow flex flex-col gap-2 pt-4 items-center h-full"><span className="text-yellow">RO 2</span>Determine if commodity groups have significantly different CPI percent change across Philippine regions (if so, classify commodity groups).</div>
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
          Data Collection & Pre-Processing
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


        {/* Nutshell Plot */}
        <div className="mb-12">
          <h3 className="text-xl font-bold mb-4 ">
            Nutshell Plot: Inflation Velocity per Region Over Time
          </h3>
          <p className="mb-3">The nutshell plot encompasses our findings in one graph. Given the time-series and multi-regional data, we decided to use an annotated line graph wherein each line is a Philippine region and the highlighted line is the National baseline.
            Peaks were annotated with the events that occurred during those periods to show how these events affected the CPI rates in these regions.
          </p>

          <div className="w-full relative h-[600px]">
            <Image
              src="/cs132-final-project/nutshell-plot-updated.png"
              alt="Line chart showing monthly inflation velocity across regions"
              fill
              objectFit="contain"
            />
          </div>
          <p className="text-sm mt-3 text-center">
            CPI % Change over time across multiple regions with annotated peaks.
          </p>
        </div>

        {/* Research Question 1 */}
        <div className="mb-10 p-4 bg-blue/[10%]">
          <h3 className="text-xl font-bold mb-4 ">
            RQ1: Which Philippine regions have the highest and lowest rates of change in CPI?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-6">
            <div className="flex flex-col ">
              <div className="w-full relative h-[300px]">
                <Image
                  src="/cs132-final-project/rq1-line-chart.jpg"
                  alt="Line chart showing monthly inflation velocity across regions"
                  fill
                  objectFit="contain"
                />
              </div>
              <p className="text-sm">
                Regions' CPI % change follow similar peaks and dips over time.
              </p>
            </div>

            <div className="flex flex-col">
              <div className="w-full relative h-[300px]">
                <Image
                  src="/cs132-final-project/rq1-bar-chart.jpg"
                  alt="Line chart showing monthly inflation velocity across regions"
                  fill
                  objectFit="contain"
                />
              </div>
              <p className="text-sm">
                Top 5 highest and lowest regions have similar month-over-month (MoM) inflation velocities.
              </p>
            </div>
          </div>
        </div>

        {/* Research Question 2 */}
        <div className="mb-10 p-4 bg-yellow/[10%]">
          <h3 className="text-xl font-bold mb-4 ">
            RQ2: Which specific commodities have significantly differing CPI rates of change across Philippine regions?
          </h3>
          <div className="max-w-[800px] mx-auto">
            <div className="">
              <div className="w-full relative h-[500px]">
                <Image
                  src="/cs132-final-project/rq2-heatmap-drivers.jpg"
                  alt="Line chart showing monthly inflation velocity across regions"
                  fill
                  objectFit="contain"
                />
              </div>
              <p className="text-sm">
                Heatmap illustrates how some commodity groups (e.g., Food, Transport) act as the primary drivers of month-over-month inflation within specific regions.
              </p>
            </div>
          </div>
        </div>

        {/* Research Question 3 */}
        <div className="mb-10 p-4 bg-orange/[10%]">
          <h3 className="text-xl font-bold mb-4 ">
            RQ3: Are there recurring seasonal patterns of prices of particular commodity groups?
          </h3>

          <div className="grid grid-cols-2 gap-6">
            <div className="flex flex-col gap-3">
              <div className="w-full relative h-[300px]">
                <Image
                  src="/cs132-final-project/rq3-heatmap-seasonality.jpg"
                  alt="Line chart showing monthly inflation velocity across regions"
                  fill
                  objectFit="contain"
                />
              </div>
              <p className="text-sm">
                Average MoM % change organized by calendar month to identify recurring seasonal price spikes across different commodity groups. Using the average is not outlier-resistant.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <div className="w-full relative h-[300px]">
                <Image
                  src="/cs132-final-project/rq3-heatmap-seasonality-outlier.jpg"
                  alt="Line chart showing monthly inflation velocity across regions"
                  fill
                  objectFit="contain"
                />
              </div>
              <p className="text-sm">
                A median-based seasonality heatmap that mitigates the effect of extreme outliers, sorted vertically from most seasonal to least seasonal commodity groups. Using median makes this resistant to outlier time periods.
              </p>
            </div>
          </div>
        </div>

        {/* Research Question 4 */}
        <div className="mb-10 p-4 bg-highlight/[10%]">
          <h3 className="text-xl font-bold mb-4 ">
            RQ4: Which time periods have the lowest and highest rates of change in CPI?
          </h3>

          <div className="">
            <div className="w-full relative h-[450px]">
              <Image
                src="/cs132-final-project/rq4-extremes-bar-chart.jpg"
                alt="Line chart showing monthly inflation velocity across regions"
                fill
                objectFit="contain"
              />
            </div>
            <p className="text-sm">
              The highest and lowest months of CPI % change have drastically different velocities, illustrating that there may be a signficant temporal difference in CPI % change. The right bar chart shows the highest and lowest commodities and which time periods these occurred in. Transport seems to have the highest variance since it populates both the lowest and highest CPI-rate time periods.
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
        <h3 className="text-xl font-bold mt-4 mb-2">Normality Testing</h3>

        <div className="w-full relative h-[450px]">
          <Image
            src="/cs132-final-project/normality.png"
            alt="Line chart showing monthly inflation velocity across regions"
            fill
            objectFit="contain"
          />
        </div>
        <p className="mb-6 ">
          Before we conducted our hypotheses testing, we first tested for our dataset's normality with the D'Agostino's K-squared test. The result (<i className="text-orange">K-squared: 64311.2593, P-value: 0.0</i>) of the test showed that the dataset was not normally distributed which meant we could not use parametric hypotheses testing.
        </p>


        <p className="mb-6 ">
          The non-parametric test we used was the Kruskal-Wallis H-test (a non-parametric equivalent to ANOVA) across all hypotheses to determine statistical significance at an alpha level of 0.05.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Hypothesis 1 */}
          <div className="bg-blue/[5%] p-5 rounded-xl border border-blue flex flex-col">
            <h3 className="text-lg font-bold  mb-3 text-blue">Hypothesis 1: Regional Difference</h3>
            <div className="text-sm  space-y-2 mb-4">
              <p><strong>H₀:</strong> There is no difference between the CPI rates of change across different Philippine regions.</p>
              <p><strong>H₁:</strong> There are significant differences in the CPI rates of change across different Philippine regions.</p>
            </div>
            <div className="">
              <p>Test: Kruskal-Wallis H-test</p>
              <p>H-Statistic: 3.8930</p>
              <p>P-Value: 0.99991380 <span className="text-red-500"> &gt; 0.05</span></p>
            </div>
            <div className="mt-4 p-3 bg-red-50 border-l-4 border-red-500 text-red-700 font-medium text-sm">
              Fail to reject H₀. No significant difference across regions.
            </div>
          </div>

          {/* Hypothesis 2 */}
          <div className="bg-yellow/[5%] p-5 rounded-xl border border-yellow flex flex-col">
            <h3 className="text-lg font-bold  mb-3 text-yellow">Hypothesis 2: Commodity Differences</h3>
            <div className="text-sm  space-y-2 mb-4">
              <p><strong>H₀:</strong> There is no difference in commodity group CPI rates of change across Philippine Regions.</p>
              <p><strong>H₁:</strong> There are significant differences in commodity group CPI rates of change across Philippine Regions.</p>
            </div>
            <div className="">
              <p>Test: Kruskal-Wallis H-test per commodity group</p>
              <p className="mt-1">Significant (<span className="text-green-500">&lt; 0.05</span>) Variations Found In:</p>
              <ul className="list-disc pl-5 mt-1 text-xs">
                <li>Restaurants & Accommodation (p = 1.13e-17)</li>
                <li>Recreation, Sport & Culture (p = 1.65e-16)</li>
                <li>Alcoholic Beverages & Tobacco (p = 4.42e-08)</li>
                <li>Health (p = 6.53e-08)</li>
                <li>Furnishings & Routine Maintenance (p = 3.65e-07)</li>
              </ul>
            </div>
            <div className="mt-4 p-3 bg-green-50 border-l-4 border-green-500 text-green-700 font-medium text-sm">
              Reject H₀. There are significant differences in commodity group CPI rates of change across Philippine Regions.
            </div>
            {/* Dunn's Test Results for H3 */}
            <div className="mt-4 p-3 bg-highlight/[5%] border border-highlight rounded text-sm">
              <p className="font-bold mb-2">Post-Hoc Analysis (Dunn's Test w/ Holm-Bonferroni correction):</p>
              <p className="text-xs mb-1">Commodity groups per region with statistically significant pairwise (commodity + region X commodity + region) differences:</p>
              <ul className="list-disc pl-5 text-xs space-y-1">
                <li><strong className="text-highlight">02 - Alcoholic Beverages and Tobacco:</strong> Found 8 statistically significant pairwise regional differences.</li>
                <li><strong className="text-highlight">03 - Clothing and Footwear:</strong> Found 34 statistically significant pairwise regional differences.</li>
                <li><strong className="text-highlight">05 - Furnishings, Household Equipment and Routine Household Maintenance:</strong> Found 9 statistically significant pairwise regional differences.</li>
                <li><strong className="text-highlight">06 - Health:</strong> Found 13 statistically significant pairwise regional differences.</li>
                <li><strong className="text-highlight">09 - Recreation, Sport and Culture:</strong> Found 29 statistically significant pairwise regional differences.</li>
                <li><strong className="text-highlight">11 - Restaurants and Accommodation Services:</strong> Found 32 statistically significant pairwise regional differences.</li>
                <li><strong className="text-highlight">13 - Personal Care, and Miscellaneous Goods and Services:</strong> Found 14 statistically significant pairwise regional differences.</li>
              </ul>
            </div>
          </div>

          {/* Hypothesis 3 */}
          <div className="bg-orange/[5%] p-5 rounded-lg border border-orange flex flex-col">
            <h3 className="text-lg font-bold  mb-3 text-orange">Hypothesis 3: Seasonality</h3>
            <div className="text-sm  space-y-2 mb-4">
              <p><strong>H₀:</strong> There are no recurring seasonal patterns in commodity group CPI prices across Philippine Regions.</p>
              <p><strong>H₁:</strong> There are recurring seasonal patterns in commodity group CPI prices across Philippine Regions.</p>
            </div>
            <div className="">
              <p>Test: Kruskal-Wallis per commodity group</p>
              <p className="mt-1">Seasonally Significant (<span className="text-green-500">&lt; 0.05</span>) Commodities:</p>
              <ul className="list-disc pl-5 mt-1 text-xs">
                <li>Food & Non-Alcoholic Beverages (adj. p = 0.0014)</li>
                <li>Education Services (adj. p = 0.0014)</li>
                <li>Recreation, Sport & Culture (adj. p = 0.0154)</li>
                <li>Health (adj. p = 0.0207)</li>
              </ul>
            </div>
            <div className="mt-4 p-3 bg-green-50 border-l-4 border-green-500 text-green-700 font-medium text-sm">
              Reject H₀. Significant recurring seasonal patterns exist within specific commodity groups.
            </div>
            <div className="mt-4 p-3 bg-highlight/[5%] border border-highlight rounded text-sm">
              <p className="font-bold mb-2">Post-Hoc Analysis (Dunn's Test w/ Holm-Bonferroni correction):</p>
              <p className="text-xs mb-2">Significant monthly pairwise differences for seasonal commodities:</p>
              <ul className="list-disc pl-5 text-xs space-y-3">
                <li>
                  <strong>01 - Food & Non-Alcoholic Beverages:</strong> 4 significant monthly seasonal transitions found.
                  <ul className="list-[circle] pl-5 mt-1 space-y-1 text-highlight">
                    <li>January vs. February (adj. p = 0.0021)</li>
                    <li>January vs. March (adj. p = 0.0027)</li>
                    <li>February vs. December (adj. p = 0.0348)</li>
                    <li>March vs. December (adj. p = 0.0429)</li>
                  </ul>
                </li>
                <li>
                  <strong>06 - Health:</strong> 2 significant monthly seasonal transitions found.
                  <ul className="list-[circle] pl-5 mt-1 space-y-1 text-highlight">
                    <li>January vs. October (adj. p = 0.0208)</li>
                    <li>July vs. October (adj. p = 0.0047)</li>
                  </ul>
                </li>
                <li>
                  <strong>09 - Recreation, Sport and Culture:</strong> 1 significant monthly seasonal transition found.
                  <ul className="list-[circle] pl-5 mt-1 space-y-1 text-highlight">
                    <li>February vs. March (adj. p = 0.0070)</li>
                  </ul>
                </li>
                <li>
                  <strong>10 - Education Services:</strong> <span className="text-highlight">0 statistically significant</span> monthly seasonal transitions found post-hoc (all adj. p &gt; 0.05).
                </li>
              </ul>
            </div>
          </div>


          {/* Hypothesis 4 */}
          <div className="bg-highlight/[5%] p-5 rounded-xl border border-highlight flex flex-col">
            <h3 className="text-lg font-bold  mb-3 text-highlight">Hypothesis 4: Temporal Difference</h3>
            <div className="text-sm  space-y-2 mb-4">
              <p><strong>H₀:</strong> There are no time periods of significantly different rates of change for CPI.</p>
              <p><strong>H₁:</strong> There are time periods of significantly different rates of change for CPI.</p>
            </div>
            <div className="">
              <p>Test: Kruskal-Wallis H-test (Grouped by Year)</p>
              <p>H-Statistic: 194.1263</p>
              <p>P-Value: 1.102e-37 <span className="text-green-500"> &lt; 0.05</span></p>
            </div>
            <div className="mt-4 p-3 bg-green-50 border-l-4 border-green-500 text-green-700 font-medium text-sm">
              Reject H₀. There are time periods with significantly different rates of change.
            </div>
            {/* Dunn's Test Results for H2 */}
            <div className="mt-4 p-3 bg-highlight/[5%] border border-highlight rounded text-sm">
              <p className="font-bold mb-2">Post-Hoc Analysis (Dunn's Test w/ Holm-Bonferroni correction):</p>
              <p className="text-xs mb-1">Significant temporal differences (adj. p &lt; 0.05) include:</p>
              <ul className="list-disc pl-5 text-xs space-y-1">
                <li><strong className="text-highlight">2022</strong> vs. All other years (2018-2021, 2023-2026) (adj. p &le; 0.0001)</li>
                <li><strong className="text-highlight">2018</strong> vs. 2019, 2020, 2021, 2023, 2024, 2025 (adj. p &lt; 0.02)</li>
                <li><strong className="text-highlight">2026</strong> vs. 2019, 2020, 2024, 2025 (adj. p &lt; 0.02)</li>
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
        <p className="mb-6">
          As per the results of our hypotheses testing, we found that the CPI percent change has <span className="text-blue">no significant difference across Philippine regions</span>, but does have <span className="text-highlight">significant differences across time periods</span>.
          The specific years that were highlighted were 2018 (likely due to Typhoon Ompong affecting southern regions), 2022 (likely due to Super Typhoon Odette), and 2026 (likely due to Iran war gas hikes and El Niño alerts).
          The lack of geographic difference is likely due to the fact that when major events happen in the Philippines, they happen on a national scale such as with natural disasters. This generally affects all the regions. There are, however, regions with some outliers but these regions do not have enough of a difference over the years in their overall trends to be statistically significant.
          An example of this is MIMAROPA whose peak is in late 2018, likely due to Typhoon Ompong which hit that region particularly hard.
        </p>

        <p>
          In terms of commodity groups, we found that <span className="text-yellow">there is a significant difference in the CPI percent change of commodity groups across different Philippine regions</span>, and <span className="text-orange">the CPI percent change for three of the commodity groups have some seasonal property</span>.
          These three commodity groups are: 1&#41; Food & Non-Alcoholic Beverages, 2&#41; Health, and 3&#41; Recreation, Sport and Culture. Education was initially found to fail to reject the null hypothesis meaning it could possibly have some seasonal trends, but after the Dunn's Test we found that it had no "seasonal transitions" or in simpler terms it had no significant seasonality across multiple years.
        </p>
      </section>


      {/* Recomm Section */}
      <section className="relative mb-12 px-4 md:px-12 py-4">
        <div className="absolute -top-[72px]" id="recomm" />
        <h2 className="text-4xl font-black mb-4 border-b-1 border-border pb-2">
          Limitations & Recommendations
        </h2>
        <p className="">
          This project was conducted using <span className="text-blue">publicly available data</span> provided by the Philippine Statistics Authority (PSA)'s website. The data had a lot of <span className="text-orange">null values</span> which forced us to use the "high-level" aggregate commodity groups and geographic regions.
          Given more time and resources, we would have liked to explore a more complete dataset with "finer" / more specific commodity groups and geolocations. It would have been interesting to fully get into the specifics of which item prices fluctuate over time and in which
          specific geolocations within a region. Towards the end of the project, we also looked into the <span className="text-highlight">historical events</span> that caused the peaks and lows of the CPI percent change. Given more data we would have liked to see how different types of events (e.g. meteorological, political, etc.) affect
          the CPI percent change and maybe even conducted a correlation analysis on this.
        </p>
      </section>


      {/* Clustering */}
      <section className="relative mb-12 px-4 md:px-12 py-4">
        <div className="absolute -top-[72px]" id="ml" />
        <h2 className="text-4xl font-black mb-4 border-b-1 border-border pb-2">
          K-Means Clustering
        </h2>

        <p className="mb-6">
          As an additional exercise, we made a small <span className="text-blue">K-means Clustering model</span> to cluster commodity groups by 4 features: The commodity group's overall median, its standard deviation, its max spike (high or low), and its seasonality strength. The seasonality strength is simply the standard deviation of per month median for the specific commodity.
          In simpler terms, we took the median value of January, February, etc. for one commodity group and took the standard deviation to see how much that commodity deviated over the year. The higher the standard deviation, the more likely the commodity's price would consistently fluctuate over any one year.
        </p>

        <div className="w-full relative h-[450px]">
          <Image
            src="/cs132-final-project/clustering-eval.png"
            alt="Line chart showing monthly inflation velocity across regions"
            fill
            objectFit="contain"
          />
        </div>

        <p className="mb-6">
          Using the elbow method, silhouette score, and gap statistic, we determined that <span className="text-orange">K = 2 clusters</span> would be optimal for the 13 commodity groups.
          Despite this, we decided to go with 3 clusters for the final graphic to better separate the <span className="text-highlight">exteremly volatile</span> commodity group, <i>Transportation</i>, from the rest of the groups.
        </p>


        <div className="w-full relative h-[450px]">
          <Image
            src="/cs132-final-project/clustering.png"
            alt="Line chart showing monthly inflation velocity across regions"
            fill
            objectFit="contain"
          />
        </div>


        <p className="">
          We used <span className="text-blue">Principal Component Analysis (PCA) visualization</span> to project the clusters onto 2 dimensions. Group 0 represents the more stable commodity groups whose CPI percent change is not as volatile as group 1. Group 1 represents the higher volatility commodities such as Food and Beverages (both non-alcoholic and alcoholic). As seen above, the Transportation commodity group is leagues above the other high volatility commodity groups which is why we decided on 3 clusters instead of 2.
          Having 3 clusters better represents the sheer volatility of the Transportation commodity group.
        </p>


      </section>
      {/* About Us Section */}
      <section className="relative mb-12 px-4 md:px-12 py-4">
        <div className="absolute -top-[72px]" id="aboutus" />
        <h2 className="text-4xl font-black mb-4 border-b-1 border-border pb-2">
          About Us
        </h2>

        <div className="flex flex-row items-center gap-8 my-12">
          <div className="flex flex-col gap-2 items-center">
            <div className="relative aspect-square w-[88px] rounded-full overflow-clip">
              <Image fill objectFit="cover" alt="JRBuizon" src="/cs132-final-project/pabbie.jpg" />
            </div>

            <span>Jeremiah Ryan Buizon</span>

          </div>

          <div className="flex flex-col gap-2 items-center">
            <div className="relative aspect-square w-[88px] rounded-full overflow-clip">
              <Image fill objectFit="cover" alt="JRBuizon" src="/cs132-final-project/Antonio.jpg" />
            </div>

            <span>Antonio Magpantay</span>

          </div>

          <div className="flex flex-col gap-2 items-center">
            <div className="relative aspect-square w-[88px] rounded-full overflow-clip">
              <Image fill objectFit="cover" alt="JRBuizon" src="/cs132-final-project/Jephthah.jfif" />
            </div>

            <span>Jephthah Calinawan</span>

          </div>

          <div className="flex flex-col gap-2 items-center">
            <div className="relative aspect-square w-[88px] rounded-full overflow-clip">
              <Image fill objectFit="cover" alt="JRBuizon" src="/cs132-final-project/Bugaoan.jpeg" />
            </div>

            <span>Carl Joseph Bugaoan</span>

          </div>

        </div>
        <p className="mb-4">
          We are <strong>Group Cornetto</strong>, a team of Computer Science students at the University of the Philippines Diliman collaborating on our CS 132 project, <em>Saan Aabot 20 PHP Mo? Regional CPI Analysis from 2018 to 1st Quarter 2026</em>, aligned with UN SDG 8: Decent Work and Economic Growth.
        </p>

      </section>

    </main>
  );
}
