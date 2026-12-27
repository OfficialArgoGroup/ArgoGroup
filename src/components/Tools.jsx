import { TOOLS } from '../tools.js'

/**
 * Rows of tool logos that scroll left on their own (CSS only, see .tools in
 * editorial.css). `rows` is MARKETING_TOOLS or TECHNOLOGY_TOOLS, in tools.js.
 * Each row holds its list twice and moves by exactly one list, so the loop has
 * no seam. The second list is hidden from screen readers.
 */
export default function Tools({ title, rows }) {
  return (
    <section className="tools" aria-labelledby="tools-title">
      <div className="container">
        <h2 className="tools-title" id="tools-title">{title}</h2>
        <div className="tools-rows">
          {rows.map(({ width, names }, index) => (
            <div className="tools-row" key={index} style={{ '--list': width }}>
              {[false, true].map((copy) => (
                <ul className="tools-list" key={String(copy)} aria-hidden={copy || undefined}>
                  {names.map((name) => {
                    const { logo, w, h } = TOOLS[name]
                    return (
                      <li className="tool" key={name}>
                        <img src={`/tools/${logo}.svg`} alt="" width={w} height={h} style={{ '--w': `${w}px` }} />
                        <span>{name}</span>
                      </li>
                    )
                  })}
                </ul>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
