export default function NetworkAnalysis() {
  return (
    <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg space-y-6">
      <h2 className="text-2xl font-bold text-primary dark:text-yellow-400">
        Network Analysis
      </h2>
      <p>
        One of the first steps for transportation network analysis projects is to create the data modeling infrastructure. Learn the basic concepts of network data modeling in ArcGIS and how to use the ArcGIS Network Analyst extension to create a network dataset. Exercises can be completed with ArcGIS Pro.
      </p>

      <h3 className="font-semibold">Goals:</h3>
      <ul className="list-disc list-inside">
        <li>Organize the source data for a network dataset.</li>
        <li>Create a network dataset.</li>
        <li>Ensure network elements are properly connected and network attributes are established.</li>
      </ul>

      <h3 className="font-semibold">Prerequisites:</h3>
      <p>This course is aimed at those who have prior ArcGIS Pro experience.</p>

      <h3 className="font-semibold">Content:</h3>
      <ol className="list-decimal list-inside">
        <li>Finding the Best Paths</li>
        <li>Preparing for Network Analysis</li>
        <li>Configure a Network Dataset in ArcGIS Pro</li>
        <li>Creating Optimized Routes Using ArcGIS Pro</li>
        <li>Creating an Origin-Destination Cost Matrix in ArcGIS Pro</li>
        <li>Finding the Closest Facilities Using ArcGIS Pro</li>
        <li>Generating Service Areas Using ArcGIS Pro</li>
        <li>Finding the Optimal Location of Facilities Using ArcGIS Pro</li>
        <li>Creating a Vehicle routing problem in ArcGIS Pro</li>
      </ol>
    </div>
  );
}
