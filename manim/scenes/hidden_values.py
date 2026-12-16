"""Silent instructional rendering pilot: no external assets or student data."""
from manim import Scene, Text, VGroup, FadeIn, FadeOut, TransformFromCopy, UP, DOWN, WHITE, GOLD, TEAL, Rectangle, Create

class HiddenValues(Scene):
    def construct(self):
        self.camera.background_color = "#172B2C"
        title = Text("Hidden Values", color=GOLD, font_size=54).to_edge(UP, buff=0.5)
        subtitle = Text("Expanded form", color=WHITE, font_size=29).next_to(title, DOWN, buff=0.18)
        self.play(FadeIn(title), FadeIn(subtitle))
        for number, digits, labels, terms in [
            ("246", ["2", "4", "6"], ["Hundreds", "Tens", "Ones"], ["200", "40", "6"]),
            ("42.06", ["4", "2", "0", "6"], ["Tens", "Ones", "Tenths", "Hundredths"], ["40", "2", "0", "0.06"]),
        ]:
            prompt = Text(number, font_size=68, color=GOLD).move_to(UP*1.12)
            self.play(FadeIn(prompt), run_time=0.6)
            cells = VGroup()
            for digit, label, term in zip(digits, labels, terms):
                card = Rectangle(width=2.55, height=1.5, stroke_color=TEAL, fill_color="#214844", fill_opacity=1)
                place = Text(label, font_size=24, color=WHITE).move_to(card.get_center()+UP*0.46)
                d = Text(digit, font_size=40, color=GOLD).move_to(card.get_center())
                value = Text(term, font_size=30, color=WHITE).move_to(card.get_center()+DOWN*0.48)
                cells.add(VGroup(card, place, d, value))
            cells.arrange(buff=0.19).move_to(DOWN*0.35)
            self.play(*[FadeIn(card) for card in cells], run_time=0.9)
            self.wait(1.0)
            expression = Text(number+" = "+" + ".join(v for v in terms if v!="0"), font_size=41, color=TEAL).move_to(DOWN*2.0)
            self.play(TransformFromCopy(cells, expression), run_time=1.2)
            note = Text("Keep every nonzero digit in its correct place.", font_size=25, color=WHITE).move_to(DOWN*2.85)
            self.play(FadeIn(note), run_time=0.45)
            self.wait(1.5)
            self.play(FadeOut(VGroup(prompt,cells,expression,note)), run_time=0.6)
        final = Text("Every digit has a place.", font_size=48, color=GOLD).move_to(UP*0.1)
        detail = Text("Find the values. Add them together.", font_size=31,color=WHITE).next_to(final,DOWN)
        self.play(FadeIn(final),FadeIn(detail))
        self.wait(1.5)
