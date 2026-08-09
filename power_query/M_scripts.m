// ===============================================================================
// POWER QUERY M SCRIPT: Data Ingestion & Transformation
// Project: Flight Delay Analytics Dashboard
// ===============================================================================

// -------------------------------------------------------------------------------
// 1. FactFlightDelays Query
// -------------------------------------------------------------------------------
let
    Source = Csv.Document(File.Contents(File.Directory(Path.From(Text.From(Binary.From("...")))) & "\data\star_schema\FactFlightDelays.csv"),[Delimiter=",", Columns=23, Encoding=65001, QuoteStyle=QuoteStyle.None]),
    #"Promoted Headers" = Table.PromoteHeaders(Source, [PromoteAllScalars=true]),
    #"Changed Type" = Table.TransformColumnTypes(#"Promoted Headers",{
        {"FlightDate", type date},
        {"CarrierCode", type text},
        {"FlightNumber", type text},
        {"OriginAirport", type text},
        {"DestAirport", type text},
        {"Route", type text},
        {"CRSDepTime", type text},
        {"DepTime", type text},
        {"DepDelayMinutes", Int64.Type},
        {"DepDel15", Int64.Type},
        {"CRSArrTime", type text},
        {"ArrTime", type text},
        {"ArrDelayMinutes", Int64.Type},
        {"ArrDel15", Int64.Type},
        {"Cancelled", Int64.Type},
        {"CancellationCode", type text},
        {"Diverted", Int64.Type},
        {"CarrierDelay", Int64.Type},
        {"WeatherDelay", Int64.Type},
        {"NASDelay", Int64.Type},
        {"SecurityDelay", Int64.Type},
        {"LateAircraftDelay", Int64.Type},
        {"FlightDistanceMiles", Int64.Type}
    })
in
    #"Changed Type"


// -------------------------------------------------------------------------------
// 2. DimDate Query
// -------------------------------------------------------------------------------
let
    Source = Csv.Document(File.Contents(File.Directory(Path.From(Text.From(Binary.From("...")))) & "\data\star_schema\DimDate.csv"),[Delimiter=",", Columns=11, Encoding=65001, QuoteStyle=QuoteStyle.None]),
    #"Promoted Headers" = Table.PromoteHeaders(Source, [PromoteAllScalars=true]),
    #"Changed Type" = Table.TransformColumnTypes(#"Promoted Headers",{
        {"DateKey", type date},
        {"Date", type date},
        {"Year", Int64.Type},
        {"Quarter", type text},
        {"YearQuarter", type text},
        {"Month", Int64.Type},
        {"MonthName", type text},
        {"YearMonth", type text},
        {"DayOfMonth", Int64.Type},
        {"DayOfWeek", type text},
        {"DayOfWeekNumber", Int64.Type},
        {"IsWeekend", Int64.Type}
    })
in
    #"Changed Type"
