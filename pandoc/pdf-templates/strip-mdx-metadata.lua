-- MDX page titles belong to the website. The PDF already uses the headings.
function Para(paragraph)
  if pandoc.utils.stringify(paragraph):match("^export const metadata = { title: .- };$") then
    return {}
  end
end
