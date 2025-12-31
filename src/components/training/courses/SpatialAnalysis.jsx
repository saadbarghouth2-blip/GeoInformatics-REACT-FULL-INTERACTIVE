export default function SpatialAnalysis() {
  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 transition-colors duration-500">
      <div className="max-w-5xl mx-auto px-6 space-y-12">

        {/* Title */}
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">
            Spatial Analysis in ArcGIS Pro
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Advanced spatial analysis techniques for real-world decision making
          </p>
        </div>

        {/* Course Description */}
        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg space-y-4">
          <h2 className="text-2xl font-semibold">Course Description</h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            This course introduces GIS professionals and analysts to spatial analysis
            techniques using ArcGIS Pro. Participants will learn how to derive insights,
            patterns, and decisions from spatial data by applying a wide range of
            analytical methods on vector, raster, 3D, temporal, and network datasets.
          </p>
        </div>

        {/* Objectives */}
        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-semibold mb-4">Course Objectives</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-300">
            <li>Understand the fundamental types of spatial analysis.</li>
            <li>Apply ArcGIS Pro tools to solve spatial problems.</li>
            <li>Execute proximity, overlay, 3D, temporal, statistical, and network analyses.</li>
            <li>Design and perform real-world analytical scenarios.</li>
          </ul>
        </div>

        {/* Prerequisites */}
        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-semibold mb-2">Prerequisites</h2>
          <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300">
            <li>Basic knowledge of GIS concepts.</li>
            <li>Familiarity with ArcGIS Pro interface and geoprocessing tools.</li>
          </ul>
        </div>

        {/* Modules */}
        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg space-y-8">
          <h2 className="text-2xl font-semibold">Course Modules</h2>

          {/* Module 1 */}
          <div>
            <h3 className="text-lg font-semibold">Module 1: Introduction to Spatial Analysis</h3>
            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300">
              <li>What is spatial analysis?</li>
              <li>Spatial vs non-spatial analysis</li>
              <li>Vector and raster data models</li>
              <li>Types of spatial analysis in ArcGIS Pro</li>
              <li>Analysis extensions and geoprocessing tools</li>
            </ul>
          </div>

          {/* Module 2 */}
          <div>
            <h3 className="text-lg font-semibold">Module 2: Overlay Analysis</h3>
            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300">
              <li>Intersect, Union, Identity, Erase</li>
              <li>Symmetrical Difference and Spatial Join</li>
              <li>Overlay applications in land use and hazard analysis</li>
              <li>Hands-on: Identify schools inside flood zones</li>
            </ul>
          </div>

          {/* Module 3 */}
          <div>
            <h3 className="text-lg font-semibold">Module 3: Proximity Analysis</h3>
            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300">
              <li>Buffer and Multiple Ring Buffer</li>
              <li>Near and Point Distance</li>
              <li>Euclidean and Cost Distance</li>
              <li>Hands-on: Identify buildings within service distances</li>
            </ul>
          </div>

          {/* Module 4 */}
          <div>
            <h3 className="text-lg font-semibold">Module 4: 3D Analysis</h3>
            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300">
              <li>Surface analysis: Hillshade, Slope, Aspect</li>
              <li>Viewshed and Line of Sight</li>
              <li>Cut/Fill and volume estimation</li>
              <li>3D visualization for planning and engineering</li>
            </ul>
          </div>

          {/* Module 5 */}
          <div>
            <h3 className="text-lg font-semibold">Module 5: Network Analysis</h3>
            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300">
              <li>Routing and Closest Facility</li>
              <li>Service Area and OD Cost Matrix</li>
              <li>Vehicle Routing and Location-Allocation</li>
              <li>Hands-on: Emergency routing scenarios</li>
            </ul>
          </div>

          {/* Module 6 */}
          <div>
            <h3 className="text-lg font-semibold">Module 6: Temporal Analysis</h3>
            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300">
              <li>Time-enabled layers</li>
              <li>Time slider and animations</li>
              <li>Change detection</li>
              <li>Urban growth and environmental monitoring</li>
            </ul>
          </div>

          {/* Module 7 */}
          <div>
            <h3 className="text-lg font-semibold">Module 7: Spatial Statistical Analysis</h3>
            <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300">
              <li>Mean Center and Standard Distance</li>
              <li>Hot Spot Analysis (Gi*)</li>
              <li>Cluster and Outlier Analysis</li>
              <li>Moran’s I and Kernel Density</li>
              <li>Regression and spatial relationships</li>
            </ul>
          </div>
        </div>

        {/* Final Project */}
        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-semibold mb-4">Final Project</h2>
          <p className="text-gray-600 dark:text-gray-300">
            Participants will complete a comprehensive project integrating
            at least three spatial analysis techniques such as overlay,
            proximity, network, or spatial statistics. The project includes
            maps, workflows, and analytical conclusions.
          </p>
        </div>

        {/* Deliverables */}
        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-semibold mb-4">Course Deliverables</h2>
          <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300">
            <li>Course workbook (PDF)</li>
            <li>Exercise datasets (File Geodatabase)</li>
            <li>PowerPoint slide decks</li>
            <li>Instructor notes and workflow guides</li>
            <li>Final project rubric and evaluation form</li>
          </ul>
        </div>

      </div>
    </section>
  );
}
