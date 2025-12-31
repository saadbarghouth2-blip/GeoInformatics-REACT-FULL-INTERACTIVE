export default function ArcGISOnline() {
  return (
    <section className="course-details space-y-6 text-gray-800 dark:text-gray-100">
      {/* Course Title */}
      <h1 className="text-3xl md:text-4xl font-bold text-center text-primary dark:text-yellow-400">
        Comprehensive ArcGIS Online Guide
      </h1>

      {/* Intro */}
      <p className="course-intro text-lg text-center max-w-3xl mx-auto">
        ArcGIS Online is Esri’s cloud-based GIS system that allows you to create, analyze, and share spatial data and maps online.
      </p>

      {/* Sections */}
      <div className="space-y-4 mt-8">
        <div>
          <h2 className="text-2xl font-semibold mb-2 border-b-2 border-primary dark:border-yellow-400 pb-1">
            Introduction to ArcGIS Online
          </h2>
          <ul className="list-disc list-inside space-y-1 ml-2">
            <li>What is ArcGIS Online?</li>
            <li>Layer Types: Feature, Tile, Map Image, Scene Layers</li>
            <li>Coordinate System: WGS 1984 Web Mercator</li>
            <li>Main Interface: Map Viewer, Content, Groups, Organization</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2 border-b-2 border-primary dark:border-yellow-400 pb-1">
            Creating Maps
          </h2>
          <ul className="list-disc list-inside space-y-1 ml-2">
            <li>Create web maps</li>
            <li>Add CSV, Shapefile, GeoJSON</li>
            <li>Symbols & Popups</li>
            <li>Save & Share maps</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2 border-b-2 border-primary dark:border-yellow-400 pb-1">
            Spatial Analysis
          </h2>
          <ul className="list-disc list-inside space-y-1 ml-2">
            <li>Buffer</li>
            <li>Intersect</li>
            <li>Overlay</li>
            <li>Hot Spots & Density</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2 border-b-2 border-primary dark:border-yellow-400 pb-1">
            Layers & Services
          </h2>
          <ul className="list-disc list-inside space-y-1 ml-2">
            <li>Hosted Feature Layers</li>
            <li>Tile Layers</li>
            <li>Sharing & Permissions</li>
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold mb-2 border-b-2 border-primary dark:border-yellow-400 pb-1">
            Applications
          </h2>

          <div className="space-y-2 mt-2 ml-2">
            <h3 className="text-xl font-semibold">Web AppBuilder</h3>
            <p>Create web apps without coding using widgets.</p>

            <h3 className="text-xl font-semibold">Experience Builder</h3>
            <p>Highly customizable apps with modern UI.</p>

            <h3 className="text-xl font-semibold">Dashboards</h3>
            <p>Real-time monitoring using maps and charts.</p>

            <h3 className="text-xl font-semibold">Field Apps</h3>
            <ul className="list-disc list-inside ml-4 space-y-1">
              <li>Survey123</li>
              <li>Field Maps</li>
              <li>QuickCapture</li>
              <li>Workforce</li>
            </ul>

            <h3 className="text-xl font-semibold">StoryMaps & ArcGIS Hub</h3>
            <p>Storytelling, open data portals, and community engagement.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
