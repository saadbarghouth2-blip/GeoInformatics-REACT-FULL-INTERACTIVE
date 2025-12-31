export default function GISFundamentals() {
  return (
    <div className="bg-white dark:bg-gray-800 p-10 rounded-2xl shadow-2xl space-y-10 transition-all duration-500">

      {/* Title */}
      <div className="text-center">
        <h3 className="text-4xl font-bold text-primary dark:text-yellow-400 mb-2">
          GIS Fundamentals Course
        </h3>
        <p className="text-gray-600 dark:text-gray-300">
          Introduction to Geographic Information Systems
        </p>
      </div>

      {/* About */}
      <div>
        <h4 className="text-2xl font-semibold mb-3">About this Course</h4>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          Welcome to the <strong>Introduction to Geographic Information Systems (GIS)</strong> course!
          In this course, you'll learn the core concepts of GIS, including spatial data types,
          coordinate systems, map design, and Geodatabase design.
          By the end of the course, you will be able to handle different types of spatial data
          and produce maps professionally.
        </p>
      </div>

      {/* Goals */}
      <div>
        <h4 className="text-2xl font-semibold mb-3">Goals</h4>
        <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
          <li>Discover GIS capabilities</li>
          <li>Manage GIS data efficiently</li>
          <li>Create professional map visualization and layouts</li>
        </ul>
      </div>

      {/* Prerequisite */}
      <div>
        <h4 className="text-2xl font-semibold mb-3">Prerequisite</h4>
        <p className="text-gray-700 dark:text-gray-300">
          There is <strong>no prerequisite</strong> for this course.
        </p>
      </div>

      {/* Table of Content */}
      <div>
        <h4 className="text-2xl font-semibold mb-6">Table of Content</h4>

        <div className="space-y-6 text-gray-700 dark:text-gray-300">

          <div>
            <h5 className="font-semibold text-lg">1. Introduction to GIS</h5>
            <ul className="list-disc list-inside ml-4">
              <li>What is GIS?</li>
              <li>GIS history</li>
              <li>GIS components</li>
              <li>Exploring GIS capabilities</li>
            </ul>
          </div>

          <div>
            <h5 className="font-semibold text-lg">2. GIS Data</h5>
            <ul className="list-disc list-inside ml-4">
              <li>Spatial data</li>
              <li>Vector data</li>
              <li>Raster data</li>
            </ul>
          </div>

          <div>
            <h5 className="font-semibold text-lg">3. Exploring Coordinate Systems</h5>
            <ul className="list-disc list-inside ml-4">
              <li>Introduction to coordinate systems</li>
              <li>How data is represented on a map</li>
              <li>The importance of coordinate systems</li>
              <li>Geographic Coordinate System (GCS)</li>
              <li>Projected Coordinate Systems</li>
              <li>Map projections and distortions</li>
              <li>Examining coordinate systems of maps and layers</li>
              <li>Georeferencing concepts</li>
            </ul>
          </div>

          <div>
            <h5 className="font-semibold text-lg">4. GIS Software</h5>
            <ul className="list-disc list-inside ml-4">
              <li>ArcGIS Pro introduction</li>
              <li>ArcGIS Pro basics</li>
              <li>Essential GIS workflows</li>
            </ul>
          </div>

          <div>
            <h5 className="font-semibold text-lg">5. Data Management and Storage</h5>
            <ul className="list-disc list-inside ml-4">
              <li>Database vs Geodatabase</li>
              <li>Geodatabase architecture</li>
              <li>Attributes and fields</li>
              <li>Database design</li>
              <li>Editor tracking</li>
              <li>Metadata</li>
            </ul>
          </div>

          <div>
            <h5 className="font-semibold text-lg">6. Joining and Relating Data</h5>
            <ul className="list-disc list-inside ml-4">
              <li>Database cardinality</li>
              <li>Join & Relate</li>
              <li>Relationship classes</li>
              <li>Use cases</li>
            </ul>
          </div>

          <div>
            <h5 className="font-semibold text-lg">7. Selection in GIS</h5>
            <ul className="list-disc list-inside ml-4">
              <li>Types of selection</li>
              <li>Attribute-based selection</li>
              <li>Spatial-based selection</li>
              <li>Select by location</li>
              <li>Select by attribute (SQL)</li>
              <li>Definition query</li>
              <li>Spatial join</li>
            </ul>
          </div>

          <div>
            <h5 className="font-semibold text-lg">8. Data Creation and Editing</h5>
            <ul className="list-disc list-inside ml-4">
              <li>Creating points, lines, and polygons</li>
              <li>Digitizing methods</li>
              <li>Editing features</li>
              <li>Snapping and accuracy</li>
            </ul>
          </div>

          <div>
            <h5 className="font-semibold text-lg">9. Cartography and Map Design</h5>
            <ul className="list-disc list-inside ml-4">
              <li>Principles of map design</li>
              <li>Map elements</li>
              <li>Symbology & classification</li>
              <li>Labeling & annotation</li>
              <li>Thematic maps</li>
              <li>Layouts and printing</li>
            </ul>
          </div>

          <div>
            <h5 className="font-semibold text-lg">Emerging Trends in GIS</h5>
            <ul className="list-disc list-inside ml-4">
              <li>AI & Machine Learning in GIS</li>
              <li>Big Data integration</li>
              <li>Cloud Computing</li>
              <li>IoT and GIS</li>
              <li>Smart Cities</li>
              <li>3D GIS & Augmented Reality</li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
}
