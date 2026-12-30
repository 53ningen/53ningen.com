---
title: "ケーリー・ハミルトンの定理の利用"
date: "2023-12-14T20:53:29+09:00"
category: "Physics"
---
# ケーリー・ハミルトンの定理について

## ケーリー・ハミルトンの定理

> **【ケーリー・ハミルトンの定理】**
>
> $T$ を $n$ 次正方行列としてその固有多項式 $\phi_T( \lambda) =  \mid \lambda E - T \mid$ を考えたとき、
> $\lambda$ を $T$ に $1$ を $E$ に置き換えた行列の多項式について $\phi_{T}(T) = O$ が成り立つ。

これが、ケーリー・ハミルトンの定理の一般的な形です。

それではこの定理から一般に高等学校の数学 C で習う 2 次正方行列版のケーリー・ハミルトンの定理を導出してみましょう。

### 例題 1.1.

> 任意の 2 次正方行列$A$について、$ A^2 - tr(A) \cdot A +\det (A) \cdot E=O$を示せ。

### 例題 1.1. の解答

$A = \begin{bmatrix}_ a	&	b	\\ c 	&	d	\\ \end{bmatrix}$ とすれば、ケーリー・ハミルトンの定理より

$$
\begin{aligned}
\phi_{A}(\lambda)
&=  \mid \lambda E - A \mid \\
&= \begin{vmatrix} 
\lambda - a	&	\lambda - b	\\
\lambda - c 	&	\lambda - d	\\
\end{vmatrix}\\
&= (\lambda -a)(\lambda -d)-(\lambda -b)(\lambda -c)\\
&=\lambda^2 - (a+d)  \lambda + (ad-bc)\\
&=\lambda^2 - tr(A) \cdot \lambda  + \det (A)\\
\end{aligned}
$$



今 $\lambda$ を $A$、$1$ を $E$（単位行列）と読みかえれば

$$
A^2 - tr(A) \cdot A +\det (A) \cdot E=O 
$$

ここまでくれば高等学校で見慣れたあのケーリー・ハミルトンの定理になりました。

ところでこの例題の途中にはケーリー・ハミルトンの定理の使い方がよく表れています。

実際に例題に目を移してみると、まずケーリー・ハミルトンの定理にしたがい $\lambda$ の多項式を導出し、
$\lambda$ を $A$、$1$を$E$（単位行列）に置き換えた行列多項式が $O$ を満たすという展開となっています。

これにより高次の行列をより低い次数の行列多項式で表すことができます。

# ケーリー・ハミルトンの定理を使ってみよう

### 例題 2.1.

> $A= \begin{bmatrix} 1 & 4  \\ 2 & 3  \\ \end{bmatrix}$ のとき、$A^2$を求めよ。

### 例題 2.1. の解答

ケーリー・ハミルトンの定理より

$$
\begin{aligned}
\phi_{A}(\lambda) 
&= \mid \lambda E - A \mid = \begin{vmatrix} \lambda - 1	&	\lambda - 4	\ \lambda - 2 	&	\lambda - 3	\ \end{vmatrix}\\
&= (\lambda -1)(\lambda -3)-(\lambda - 4)(\lambda -  2) \\ 
&= \lambda^2 - (1+3)  \lambda + (3-8) \\
&=\lambda^2 - 4 \lambda  -5
\end{aligned}
$$

今、$\lambda$ を $A$、$1$ を $E$（単位行列）と読みかえれば

$$
A^2 - 4 A -5 E=O \Leftrightarrow A^2 = 4 A +5 E = \begin{bmatrix}
9 & 16 \\
8 & 17 \\
\end{bmatrix} 
$$

### 例題 2.2. 名古屋大編入試 平成 16 年度

> $A=
> \begin{bmatrix} -2	&	1	&	2 \\
> 2	&	-1	&	0 \\
> 4	&	-2	&	3 \\
> \end{bmatrix}
> $のとき、$A^6$を求めよ。

### 例題 2.2. の解答

ケーリー・ハミルトンの定理より $\phi\_{A}(\lambda) = \mid \lambda E - A \mid = \lambda^3 - \lambda $

今、$\lambda$を$A$と読みかえれば $A^3 - A =O  \Leftrightarrow A^3= A$

$$
\therefore A^6 = A^2 = \begin{bmatrix} -2 & 1 & -2 \\\
{-6} & 3&4 \\
0&0&1 \ \end{bmatrix} 
$$

# ケーリー・ハミルトンの定理を使って逆行列を求める

逆行列を求める問題は、編入学試験においてしばしば出題されています。その解法として代表的なものが、余因子行列を使うものと、行基本変形を使うものです。

しかし、場合によってはケーリー・ハミルトンの定理を使ったほうがはやく、正確に解けることがあるので、覚えておくとよいでしょう。

まずは、ケーリー・ハミルトンの定理をそのまま使って行列の関係式を出します。そして両辺に逆行列を掛けてやります。こうすることにより単位行列のスカラー倍の項に、逆行列が掛かり、逆行列に関する関係式を導くことが出来ます。したがって行列の和・差・積など基本的な計算で逆行列を求めることが出来ます。

行列の次数が比較的低いときにはミスが起きにくい強力な解法となります。実際に以下の例題でこの事実を確認してみてください。

### 例題 3.1.

> $A= \begin{bmatrix} 1 & 4  \\ 2 & 3  \\ \end{bmatrix}$ のとき、その逆行列 $A^{-1}$ を求めよ。

### 例題 3.1. の解答

ケーリー・ハミルトンの定理より

$$
\begin{aligned}
\phi_{A}(\lambda) 
&= \mid \lambda E - A \mid  \\
&= \begin{vmatrix} \lambda - 1 & \lambda - 4 \\
\lambda - 2 & \lambda - 3 \ \end{vmatrix} \\
&= (\lambda -1)(\lambda -3)-(\lambda - 4)(\lambda - 2) \\
&=\lambda^2 - (1+3) \lambda + (3-8) \\
&=\lambda^2 - 4 \lambda -5 
\end{aligned}
$$

今、$\lambda$を$A$、$1$を$E$（単位行列）と読みかえれば

$$
A^2 - 4 A -5 E=O
$$

両辺に左から$A^{-1}$ を掛けて

$$
A - 4 E -5 A^{-1} = 0 \Leftrightarrow \\
5A^{-1} = A - 4E= \begin{bmatrix} -3 & 4\\
2  & -1\ \end{bmatrix}
$$

$$
\therefore A^{-1} = \begin{bmatrix}
{-3}/5 & 4/5 \\
2/5 & -1/5 \\
\end{bmatrix} 
$$

# ケーリー・ハミルトンの定理について

## ケーリー・ハミルトンの定理

> **【ケーリー・ハミルトンの定理】**
>
> $T$ を $n$ 次正方行列としてその固有多項式 $\phi_T( \lambda) =  \mid \lambda E - T \mid$ を考えたとき、
> $\lambda$ を $T$ に $1$ を $E$ に置き換えた行列の多項式について $\phi_{T}(T) = O$ が成り立つ。

これが、ケーリー・ハミルトンの定理の一般的な形です。

それではこの定理から一般に高等学校の数学 C で習う 2 次正方行列版のケーリー・ハミルトンの定理を導出してみましょう。

### 例題 1.1.

> 任意の 2 次正方行列$A$について、$ A^2 - tr(A) \cdot A +\det (A) \cdot E=O$を示せ。

### 例題 1.1. の解答

$A = \begin{bmatrix}_ a	&	b	\\ c 	&	d	\\ \end{bmatrix}$ とすれば、ケーリー・ハミルトンの定理より

$$
\begin{aligned}
\phi_{A}(\lambda)
&=  \mid \lambda E - A \mid \\
&= \begin{vmatrix} 
\lambda - a	&	\lambda - b	\\
\lambda - c 	&	\lambda - d	\\
\end{vmatrix}\\
&= (\lambda -a)(\lambda -d)-(\lambda -b)(\lambda -c)\\
&=\lambda^2 - (a+d)  \lambda + (ad-bc)\\
&=\lambda^2 - tr(A) \cdot \lambda  + \det (A)\\
\end{aligned}
$$



今 $\lambda$ を $A$、$1$ を $E$（単位行列）と読みかえれば

$$
A^2 - tr(A) \cdot A +\det (A) \cdot E=O 
$$

ここまでくれば高等学校で見慣れたあのケーリー・ハミルトンの定理になりました。

ところでこの例題の途中にはケーリー・ハミルトンの定理の使い方がよく表れています。

実際に例題に目を移してみると、まずケーリー・ハミルトンの定理にしたがい $\lambda$ の多項式を導出し、
$\lambda$ を $A$、$1$を$E$（単位行列）に置き換えた行列多項式が $O$ を満たすという展開となっています。

これにより高次の行列をより低い次数の行列多項式で表すことができます。

# ケーリー・ハミルトンの定理を使ってみよう

### 例題 2.1.

> $A= \begin{bmatrix} 1 & 4  \\ 2 & 3  \\ \end{bmatrix}$ のとき、$A^2$を求めよ。

### 例題 2.1. の解答

ケーリー・ハミルトンの定理より

$$
\begin{aligned}
\phi_{A}(\lambda) 
&= \mid \lambda E - A \mid = \begin{vmatrix} \lambda - 1	&	\lambda - 4	\ \lambda - 2 	&	\lambda - 3	\ \end{vmatrix}\\
&= (\lambda -1)(\lambda -3)-(\lambda - 4)(\lambda -  2) \\ 
&= \lambda^2 - (1+3)  \lambda + (3-8) \\
&=\lambda^2 - 4 \lambda  -5
\end{aligned}
$$

今、$\lambda$ を $A$、$1$ を $E$（単位行列）と読みかえれば

$$
A^2 - 4 A -5 E=O \Leftrightarrow A^2 = 4 A +5 E = \begin{bmatrix}
9 & 16 \\
8 & 17 \\
\end{bmatrix} 
$$

### 例題 2.2. 名古屋大編入試 平成 16 年度

> $A=
> \begin{bmatrix} -2	&	1	&	2 \\
> 2	&	-1	&	0 \\
> 4	&	-2	&	3 \\
> \end{bmatrix}
> $のとき、$A^6$を求めよ。

### 例題 2.2. の解答

ケーリー・ハミルトンの定理より $\phi\_{A}(\lambda) = \mid \lambda E - A \mid = \lambda^3 - \lambda $

今、$\lambda$を$A$と読みかえれば $A^3 - A =O  \Leftrightarrow A^3= A$

$$
\therefore A^6 = A^2 = \begin{bmatrix} -2 & 1 & -2 \\\
{-6} & 3&4 \\
0&0&1 \ \end{bmatrix} 
$$

# ケーリー・ハミルトンの定理を使って逆行列を求める

逆行列を求める問題は、編入学試験においてしばしば出題されています。その解法として代表的なものが、余因子行列を使うものと、行基本変形を使うものです。

しかし、場合によってはケーリー・ハミルトンの定理を使ったほうがはやく、正確に解けることがあるので、覚えておくとよいでしょう。

まずは、ケーリー・ハミルトンの定理をそのまま使って行列の関係式を出します。そして両辺に逆行列を掛けてやります。こうすることにより単位行列のスカラー倍の項に、逆行列が掛かり、逆行列に関する関係式を導くことが出来ます。したがって行列の和・差・積など基本的な計算で逆行列を求めることが出来ます。

行列の次数が比較的低いときにはミスが起きにくい強力な解法となります。実際に以下の例題でこの事実を確認してみてください。

### 例題 3.1.

> $A= \begin{bmatrix} 1 & 4  \\ 2 & 3  \\ \end{bmatrix}$ のとき、その逆行列 $A^{-1}$ を求めよ。

### 例題 3.1. の解答

ケーリー・ハミルトンの定理より

$$
\begin{aligned}
\phi_{A}(\lambda) 
&= \mid \lambda E - A \mid  \\
&= \begin{vmatrix} \lambda - 1 & \lambda - 4 \\
\lambda - 2 & \lambda - 3 \ \end{vmatrix} \\
&= (\lambda -1)(\lambda -3)-(\lambda - 4)(\lambda - 2) \\
&=\lambda^2 - (1+3) \lambda + (3-8) \\
&=\lambda^2 - 4 \lambda -5 
\end{aligned}
$$

今、$\lambda$を$A$、$1$を$E$（単位行列）と読みかえれば

$$
A^2 - 4 A -5 E=O
$$

両辺に左から$A^{-1}$ を掛けて

$$
A - 4 E -5 A^{-1} = 0 \Leftrightarrow \\
5A^{-1} = A - 4E= \begin{bmatrix} -3 & 4\\
2  & -1\ \end{bmatrix}
$$

$$
\therefore A^{-1} = \begin{bmatrix}
{-3}/5 & 4/5 \\
2/5 & -1/5 \\
\end{bmatrix} 
$$
