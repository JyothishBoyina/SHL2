import { useState, useEffect } from 'react'
import { Search, Sparkles, Globe, BookOpen, Clock, Filter, Layers } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

function App() {
    const [query, setQuery] = useState('')
    const [results, setResults] = useState([])
    const [filteredResults, setFilteredResults] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const [useAI, setUseAI] = useState(true)

    // Filters State
    const [filters, setFilters] = useState({
        jobLevel: 'All',
        duration: 'All',
        testType: 'All'
    })

    const handleSearch = async (textOverride = null) => {
        const searchText = textOverride || query
        if (!searchText.trim()) return

        // Update query if using override
        if (textOverride) setQuery(textOverride)

        setLoading(true)
        setError(null)
        setResults([])
        setFilteredResults([])

        try {
            const response = await fetch('/recommend', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ text: searchText, use_ai: useAI }),
            })

            if (!response.ok) {
                throw new Error('Failed to fetch recommendations')
            }

            const data = await response.json()
            setResults(data)
            setFilteredResults(data)
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleSearch()
        }
    }

    // Filter Logic
    useEffect(() => {
        let res = [...results]

        if (filters.jobLevel !== 'All') {
            res = res.filter(item => item.job_level && item.job_level.toLowerCase().includes(filters.jobLevel.toLowerCase()))
        }

        if (filters.duration !== 'All') {
            res = res.filter(item => item.duration && item.duration.includes(filters.duration))
        }

        if (filters.testType !== 'All') {
            res = res.filter(item => item.test_type && item.test_type === filters.testType)
        }

        setFilteredResults(res)
    }, [filters, results])

    return (
        <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/20 transition-colors duration-300">
            {/* Header */}
            <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="container flex h-16 items-center justify-between">
                    <div className="flex gap-2 items-center font-bold text-2xl tracking-tighter">
                        <div className="bg-primary text-primary-foreground p-1.5 rounded-xl shadow-lg shadow-primary/20">
                            <Layers className="h-6 w-6" />
                        </div>
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">InsightHire AI</span>
                    </div>
                    <nav className="flex items-center space-x-6">
                        <Button variant="ghost" className="text-muted-foreground hover:text-foreground">Documentation</Button>
                        <Button className="font-semibold shadow-lg shadow-primary/20">Get Started</Button>
                    </nav>
                </div>
            </header>

            <main className="container py-16 md:py-24 space-y-20">

                {/* Hero / Search Section */}
                <section className="flex flex-col items-center text-center space-y-8 max-w-4xl mx-auto">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4 animate-in fade-in slide-in-from-top-4 duration-1000">
                        <Sparkles className="h-4 w-4" />
                        Next-Gen Assessment Matching
                    </div>
                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight lg:leading-[1.1] text-balance">
                        Precision hiring starts with <span className="bg-clip-text text-transparent bg-gradient-to-br from-indigo-400 via-cyan-400 to-emerald-400">InsightHire AI</span>
                    </h1>
                    <p className="text-muted-foreground text-xl md:text-2xl max-w-[80%] leading-relaxed">
                        The intelligent engine that translates job descriptions into the ideal assessment strategy. 
                        Stop guessing, start measuring.
                    </p>

                    <div className="w-full max-w-3xl flex flex-col md:flex-row gap-3 items-stretch p-3 rounded-2xl border border-border/50 bg-card/50 backdrop-blur shadow-2xl mt-10 transition-all focus-within:ring-2 ring-primary/20">
                        <div className="flex-1 flex gap-3 items-center px-4">
                            <Search className="h-6 w-6 text-muted-foreground/50" />
                            <Input
                                className="border-0 shadow-none focus-visible:ring-0 text-xl py-8 bg-transparent"
                                placeholder="Paste job description or role details here..."
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                onKeyDown={handleKeyPress}
                            />
                        </div>
                        <Button
                            size="lg"
                            onClick={() => handleSearch()}
                            disabled={loading}
                            className="bg-primary hover:bg-primary/90 text-primary-foreground px-10 py-8 text-xl font-bold rounded-xl transition-all shadow-xl shadow-primary/20"
                        >
                            {loading ? (
                                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary-foreground"></div>
                            ) : (
                                "Find Perfect Match"
                            )}
                        </Button>
                    </div>
                </section>

                {/* Filters & Results */}
                {results.length > 0 && (
                    <section className="animate-in fade-in slide-in-from-bottom-12 duration-1000 space-y-10">

                        {/* Filter Bar */}
                        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 p-6 border border-border/40 rounded-3xl bg-card/30 backdrop-blur-xl">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                                    <Filter className="h-5 w-5" />
                                </div>
                                <h3 className="font-bold text-lg">Target Refining</h3>
                            </div>

                            <div className="flex flex-wrap gap-5">
                                {/* Job Level Filter */}
                                <div className="flex flex-col gap-1.5">
                                    <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Job Level</label>
                                    <select
                                        className="h-10 rounded-xl border border-border bg-background/50 px-4 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary appearance-none min-w-[160px]"
                                        value={filters.jobLevel}
                                        onChange={(e) => setFilters({ ...filters, jobLevel: e.target.value })}
                                    >
                                        <option value="All">All Levels</option>
                                        <option value="Entry">Entry Level</option>
                                        <option value="Graduate">Graduate</option>
                                        <option value="Senior">Senior / Experienced</option>
                                        <option value="Manager">Manager / Executive</option>
                                    </select>
                                </div>

                                {/* Test Type Filter */}
                                <div className="flex flex-col gap-1.5">
                                    <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Assessment Type</label>
                                    <select
                                        className="h-10 rounded-xl border border-border bg-background/50 px-4 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary appearance-none min-w-[160px]"
                                        value={filters.testType}
                                        onChange={(e) => setFilters({ ...filters, testType: e.target.value })}
                                    >
                                        <option value="All">All Types</option>
                                        <option value="Assessment">Assessment</option>
                                        <option value="Personality">Personality</option>
                                        <option value="Cognitive">Cognitive</option>
                                        <option value="Skill">Skill Test</option>
                                    </select>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between px-2">
                            <div className="space-y-1">
                                <h2 className="text-3xl font-black tracking-tight">Recommendation Matrix</h2>
                                <p className="text-muted-foreground">Scored by our proprietary AI matching algorithm</p>
                            </div>
                            <div className="px-4 py-2 bg-secondary rounded-2xl text-sm font-bold border border-border/50">
                                {filteredResults.length} Units Found
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredResults.map((item, idx) => (
                                <Card key={idx} className="group relative overflow-hidden border-border/40 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-2 bg-gradient-to-br from-card to-card/50 rounded-3xl">
                                    <div className={`absolute top-0 right-0 p-4 bg-gradient-to-br ${idx < 3 ? 'from-cyan-500/20 to-indigo-500/20 text-cyan-400' : 'from-border/10 to-transparent text-muted-foreground'} rounded-bl-3xl text-sm font-black`}>
                                        {(item.score * 100).toFixed(0)}% MATCH
                                    </div>

                                    <CardHeader className="pt-10">
                                        <CardTitle className="leading-tight text-2xl min-h-[4rem] group-hover:text-primary transition-colors">
                                            <a href={item.url} target="_blank" rel="noreferrer">
                                                {item.name}
                                            </a>
                                        </CardTitle>
                                        <CardDescription className="line-clamp-3 min-h-[3.5rem] text-sm leading-relaxed">
                                            {item.description}
                                        </CardDescription>
                                    </CardHeader>

                                    <CardContent className="space-y-6">
                                        {/* Metadata grid */}
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="flex flex-col gap-1 p-3 bg-secondary/30 rounded-2xl border border-border/30">
                                                <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">Duration</span>
                                                <div className="flex items-center gap-2 font-semibold text-xs">
                                                    <Clock className="h-3.5 w-3.5 text-primary" />
                                                    <span>{item.duration || 'N/A'}</span>
                                                </div>
                                            </div>
                                            <div className="flex flex-col gap-1 p-3 bg-secondary/30 rounded-2xl border border-border/30">
                                                <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">Level</span>
                                                <div className="flex items-center gap-2 font-semibold text-xs">
                                                    <BookOpen className="h-3.5 w-3.5 text-primary" />
                                                    <span className="truncate">{item.job_level || 'General'}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* AI Insights */}
                                        {item.ai_insights && (
                                            <div className="p-4 bg-primary/5 border border-primary/10 rounded-2xl text-sm relative overflow-hidden group/insights">
                                                <div className="absolute top-0 left-0 w-1 h-full bg-primary opacity-50 group-hover/insights:opacity-100 transition-opacity"></div>
                                                <div className="flex items-center gap-2 mb-2 font-extrabold text-[10px] uppercase tracking-widest text-primary">
                                                    <Sparkles className="h-3 w-3" /> Intelligence Report
                                                </div>
                                                <div className="text-muted-foreground text-xs leading-relaxed line-clamp-4 group-hover:line-clamp-none transition-all">
                                                    {item.ai_insights}
                                                </div>
                                            </div>
                                        )}
                                    </CardContent>

                                    <CardFooter className="pb-8">
                                        <Button className="w-full rounded-2xl py-6 font-bold text-base shadow-lg shadow-primary/10 group-hover:bg-primary group-hover:text-primary-foreground transition-all" variant="secondary" asChild>
                                            <a href={item.url} target="_blank" rel="noreferrer">
                                                Configure Assessment
                                            </a>
                                        </Button>
                                    </CardFooter>
                                </Card>
                            ))}

                            {filteredResults.length === 0 && (
                                <div className="col-span-full py-24 text-center space-y-4 border-2 border-dashed border-border/50 rounded-3xl bg-secondary/10">
                                    <div className="inline-flex p-4 bg-background rounded-full border border-border shadow-sm">
                                        <X className="h-8 w-8 text-muted-foreground" />
                                    </div>
                                    <p className="text-xl font-bold">No results match your refinement criteria.</p>
                                    <Button variant="outline" className="rounded-xl px-8" onClick={() => setFilters({ jobLevel: 'All', duration: 'All', testType: 'All' })}>
                                        Reset Filter Matrix
                                    </Button>
                                </div>
                            )}
                        </div>
                    </section>
                )}
            </main>

            <footer className="border-t border-border/40 py-12 mt-20 bg-card/20 backdrop-blur-sm">
                <div className="container flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex gap-2 items-center font-bold text-xl tracking-tighter opacity-50">
                        <Layers className="h-5 w-5" />
                        <span>InsightHire AI</span>
                    </div>
                    <p className="text-sm text-muted-foreground">© 2025 InsightHire AI. Built for next-generation talent acquisition.</p>
                    <div className="flex gap-6">
                        <a href="#" className="text-sm text-muted-foreground hover:text-foreground">Privacy</a>
                        <a href="#" className="text-sm text-muted-foreground hover:text-foreground">Terms</a>
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default App
