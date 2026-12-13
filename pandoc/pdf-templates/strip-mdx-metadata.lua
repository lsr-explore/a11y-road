-- MDX page titles belong to the website. The PDF already uses the headings.
function Para(paragraph)
  if pandoc.utils.stringify(paragraph):match("^export const metadata = { title: .- };$") then
    return {}
  end
end

-- Latin Modern lacks the Playbook's WCAG 2.2 marker. Keep the legend and rows consistent.
function Str(text)
  text.text = text.text:gsub("✱", "*")
  return text
end
