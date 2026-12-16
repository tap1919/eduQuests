from decimal import Decimal
from pathlib import Path
import ast
# Verify the actual scene data, not only a duplicate answer key.
tree = ast.parse(Path("manim/scenes/hidden_values.py").read_text())
loop = next(n for n in ast.walk(tree) if isinstance(n, ast.For) and isinstance(n.iter, ast.List))
rows = ast.literal_eval(loop.iter)
for number, digits, labels, terms in rows:
    whole, _, frac = number.partition(".")
    expected = [Decimal(d) * 10**(len(whole)-i-1) for i,d in enumerate(whole)]
    expected += [Decimal(d).scaleb(-i-1) for i,d in enumerate(frac)]
    assert digits == list(whole+frac)
    assert list(map(Decimal,terms)) == expected
    assert sum(expected) == Decimal(number)
    names = ["Ones","Tens","Hundreds","Thousands"]
    assert labels == [names[len(whole)-i-1] for i in range(len(whole))] + ["Tenths","Hundredths","Thousandths"][:len(frac)]
print(f"PASS: {len(rows)} scene examples independently verified.")
