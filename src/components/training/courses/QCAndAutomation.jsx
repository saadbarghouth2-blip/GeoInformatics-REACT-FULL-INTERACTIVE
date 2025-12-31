export default function QCAndAutomation() {
  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100 transition-colors duration-500">
      <div className="max-w-5xl mx-auto px-6 space-y-12">

        {/* Title */}
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">
            QC & Automation in GIS
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Data Quality Control and Automation using ArcGIS Pro
          </p>
        </div>

        {/* About */}
        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg space-y-4">
          <h2 className="text-2xl font-semibold">About this Course</h2>
          <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
            This course focuses on ensuring that GIS data is clean, accurate, and ready for use.
            Using ArcGIS Pro, you will explore manual, semi-automated, and fully automated
            quality control techniques. The course also introduces automation using
            Python and ModelBuilder to build efficient QC workflows.
          </p>
        </div>

        {/* Goals */}
        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg space-y-4">
          <h2 className="text-2xl font-semibold">Course Goals</h2>
          <ul className="list-disc pl-6 space-y-2 text-gray-600 dark:text-gray-300">
            <li>Understand why data quality is critical in GIS.</li>
            <li>Apply manual QC methods to identify and fix errors.</li>
            <li>Use ArcGIS Pro built-in tools for automated QC.</li>
            <li>Build a complete QC workflow from start to finish.</li>
          </ul>
        </div>

        {/* Prerequisite */}
        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-semibold mb-2">Prerequisite</h2>
          <p className="text-gray-600 dark:text-gray-300">
            GIS Fundamentals Course
          </p>
        </div>

        {/* Table of Content */}
        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg space-y-6">
          <h2 className="text-2xl font-semibold">Table of Content</h2>

          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-lg">1. Introduction to Data Quality in GIS</h3>
              <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300">
                <li>Importance of QC in GIS workflows</li>
                <li>Common data quality issues</li>
                <li>ArcGIS Pro QC capabilities</li>
                <li>Manual, Semi-Automated, and Automated QC</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-lg">2. Manual QC Techniques</h3>
              <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300">
                <li>Visual inspection techniques</li>
                <li>Manual attribute filtering and selection</li>
                <li>Editing geometry and attributes</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-lg">3. Semi-Automated QC Techniques</h3>
              <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300">
                <li>Attribute Rules (Validation, Calculation, Constraint)</li>
                <li>Topology rules and validation</li>
                <li>Common topological errors (gaps, overlaps, dangles)</li>
                <li>Data Reviewer checks and batch jobs</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-lg">4. Automated QC Techniques</h3>
              <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300">
                <li>Introduction to arcpy for QC</li>
                <li>Python scripts for geometry and attribute validation</li>
                <li>Batch processing validation</li>
                <li>ModelBuilder automation workflows</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-lg">5. Best Practices & Case Studies</h3>
              <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300">
                <li>Creating a QC plan</li>
                <li>Real-world QC implementation examples</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-lg">6. Automation</h3>
              <ul className="list-disc pl-6 text-gray-600 dark:text-gray-300">
                <li>Attribute Rules automation</li>
                <li>ModelBuilder workflows</li>
                <li>Python scripting</li>
                <li>Automation in cartography</li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
