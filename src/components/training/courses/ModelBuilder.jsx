export default function ModelBuilder() {
  return (
    <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg space-y-6">
      <h2 className="text-2xl font-bold text-primary dark:text-yellow-400">
        ModelBuilder
      </h2>
      <p>
        Automate ArcGIS analysis workflows with geoprocessing models. Learn to create, validate, and share models, perform batch processing using iterators, and execute conditional workflows using If-Then-Else logic.
      </p>

      <h3 className="font-semibold">Goals:</h3>
      <ul className="list-disc list-inside">
        <li>Create a new geoprocessing model.</li>
        <li>Validate a model to ensure proper execution.</li>
        <li>Set model parameters for flexibility.</li>
        <li>Perform batch processing using iterators.</li>
        <li>Implement conditional branching in a model.</li>
        <li>Embed an existing model inside another.</li>
      </ul>

      <h3 className="font-semibold">Prerequisites:</h3>
      <p>This course is aimed at users with prior ArcGIS Pro experience who wish to perform batch geoprocessing using ModelBuilder.</p>

      <h3 className="font-semibold">Content:</h3>
      <ol className="list-decimal list-inside">
        <li>Finding the Best Paths.</li>
        <li>Getting Started with Geoprocessing.</li>
        <li>Building Geoprocessing Models Using ArcGIS Pro.</li>
        <li>An overview of ModelBuilder.</li>
        <li>Batch processing using model iterators.</li>
        <li>ModelBuilder utility tools.</li>
        <li>Advanced modelling techniques.</li>
        <li>ModelBuilder By If-Then-Else Logic.</li>
        <li>Create Network_By ModelBuilder From A To Z.</li>
      </ol>
    </div>
  );
}
