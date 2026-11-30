"""
Simple student presentation generator for:
Course: Applied Data Science for Economics
Student: Nurzhan Zhorabayev (Matricola: 0107113)
Output: 0107113_zhorabayev_presentation.pdf
"""

import os
import pymupdf

def hex_to_rgb(hex_str):
    hex_str = hex_str.lstrip('#')
    return tuple(int(hex_str[i:i+2], 16) / 255.0 for i in (0, 2, 4))

BG_WHITE      = (1.0, 1.0, 1.0)
HEADER_COLOR  = hex_to_rgb("#1E3A8A")  # Simple navy
TEXT_COLOR    = hex_to_rgb("#1F2937")  # Dark gray
MUTED_COLOR   = hex_to_rgb("#4B5563")  # Gray
LINE_COLOR    = hex_to_rgb("#E5E7EB")  # Light gray
CARD_BG       = hex_to_rgb("#F9FAFB")  # Very soft light gray
ACCENT_BLUE   = hex_to_rgb("#2563EB")
ACCENT_GREEN  = hex_to_rgb("#059669")
ACCENT_RED    = hex_to_rgb("#DC2626")
ACCENT_ORANGE = hex_to_rgb("#D97706")

WIDTH, HEIGHT = 1920, 1080

def draw_header_footer(page, slide_num, title, subtitle=""):
    # Header line
    page.draw_rect(pymupdf.Rect(0, 0, WIDTH, 110), fill=HEADER_COLOR, color=None)
    page.insert_text(pymupdf.Point(60, 55), title, fontname="hebo", fontsize=28, color=(1, 1, 1))
    if subtitle:
        page.insert_text(pymupdf.Point(60, 90), subtitle, fontname="helv", fontsize=16, color=(0.85, 0.9, 1.0))
    
    # Student metadata on right
    page.insert_text(pymupdf.Point(1500, 45), "Nurzhan Zhorabayev", fontname="hebo", fontsize=15, color=(1, 1, 1))
    page.insert_text(pymupdf.Point(1500, 70), "Matricola: 0107113", fontname="helv", fontsize=14, color=(0.85, 0.9, 1.0))
    page.insert_text(pymupdf.Point(1500, 92), "Applied Data Science for Economics", fontname="helv", fontsize=12, color=(0.7, 0.8, 0.95))
    
    # Footer line
    page.draw_line(pymupdf.Point(60, HEIGHT - 45), pymupdf.Point(WIDTH - 60, HEIGHT - 45), color=LINE_COLOR, width=1)
    page.insert_text(pymupdf.Point(60, HEIGHT - 20), "Country Data Analysis — Midterm Assignment", fontname="helv", fontsize=12, color=MUTED_COLOR)
    page.insert_text(pymupdf.Point(WIDTH - 150, HEIGHT - 20), f"Slide {slide_num} of 5", fontname="hebo", fontsize=12, color=HEADER_COLOR)


# ==============================================================================
# SLIDE 1: OBJECTIVES & DATASET
# ==============================================================================
def create_slide_1(doc):
    page = doc.new_page(width=WIDTH, height=HEIGHT)
    draw_header_footer(page, 1, "Objectives and Dataset", "Research question and selected socioeconomic indicators")
    
    # Left Card: Objectives
    c1 = pymupdf.Rect(60, 140, 920, 1000)
    page.draw_rect(c1, fill=CARD_BG, color=LINE_COLOR, width=1)
    
    page.insert_text(pymupdf.Point(90, 185), "Objectives", fontname="hebo", fontsize=22, color=HEADER_COLOR)
    
    obj_text = (
        "- Goal: Identify groups of countries with similar socioeconomic characteristics\n"
        "  using unsupervised clustering techniques.\n\n"
        "- Methods applied:\n"
        "  1. K-means Clustering\n"
        "  2. Hierarchical Clustering (Ward.D2 method)\n\n"
        "- Dataset:\n"
        "  * Country Data (167 countries, 10 socioeconomic indicators).\n"
        "  * Individual 90% random sample: 150 countries selected without replacement.\n"
        "  * Reproducibility: set.seed(107113) using student ID (0107113)."
    )
    page.insert_textbox(pymupdf.Rect(90, 210, 890, 480), obj_text, fontname="helv", fontsize=16, color=TEXT_COLOR)
    
    # Workflow box inside card 1
    w_box = pymupdf.Rect(90, 520, 890, 960)
    page.draw_rect(w_box, fill=(1, 1, 1), color=LINE_COLOR, width=1)
    page.insert_text(pymupdf.Point(115, 560), "Steps of the Analysis", fontname="hebo", fontsize=18, color=ACCENT_BLUE)
    
    steps_text = (
        "1. Load data and extract 90% sample (N = 150)\n\n"
        "2. Clean data (check missing values, duplicates) and scale variables\n\n"
        "3. Exploratory Data Analysis (histograms, scatter plot, boxplot, correlations)\n\n"
        "4. K-means clustering with Elbow Method\n\n"
        "5. Hierarchical clustering (Ward.D2) and comparison with K-means"
    )
    page.insert_textbox(pymupdf.Rect(115, 590, 865, 930), steps_text, fontname="helv", fontsize=15, color=MUTED_COLOR)
    
    # Right Card: The 4 Variables
    c2 = pymupdf.Rect(960, 140, 1860, 1000)
    page.draw_rect(c2, fill=CARD_BG, color=LINE_COLOR, width=1)
    
    page.insert_text(pymupdf.Point(990, 185), "Selected Variables", fontname="hebo", fontsize=22, color=HEADER_COLOR)
    page.insert_text(pymupdf.Point(990, 220), "We focus on 4 key variables to capture the main aspects of development:", fontname="helv", fontsize=15, color=MUTED_COLOR)
    
    items = [
        ("gdpp (GDP per capita)", 
         "Economic prosperity and standard of living (in US dollars).\nSample range: $231 to $87,800 (mean: $12,862).",
         ACCENT_BLUE, 255),
        ("child_mort (Child mortality rate)", 
         "Under-5 mortality per 1,000 live births. Indicator of healthcare access and sanitation.\nSample range: 2.6 to 208.0 deaths per 1,000.",
         ACCENT_RED, 440),
        ("life_expec (Life expectancy)", 
         "Average life expectancy at birth (in years). Reflects overall population health.\nSample range: 32.1 to 82.8 years (mean: 70.6 years).",
         ACCENT_GREEN, 625),
        ("total_fer (Total fertility rate)", 
         "Average number of children born per woman. Reflects demographic development.\nSample range: 1.15 to 7.49 children per woman.",
         ACCENT_ORANGE, 810)
    ]
    
    for var_title, var_desc, var_color, y_pos in items:
        ibox = pymupdf.Rect(990, y_pos, 1830, y_pos + 160)
        page.draw_rect(ibox, fill=(1, 1, 1), color=LINE_COLOR, width=1)
        page.draw_rect(pymupdf.Rect(990, y_pos, 1000, y_pos + 160), fill=var_color, color=None)
        page.insert_text(pymupdf.Point(1020, y_pos + 35), var_title, fontname="hebo", fontsize=18, color=var_color)
        page.insert_textbox(pymupdf.Rect(1020, y_pos + 50, 1810, y_pos + 145), var_desc, fontname="helv", fontsize=15, color=TEXT_COLOR)


# ==============================================================================
# SLIDE 2: DATA PREPARATION & PREPROCESSING
# ==============================================================================
def create_slide_2(doc):
    page = doc.new_page(width=WIDTH, height=HEIGHT)
    draw_header_footer(page, 2, "Data Preparation and Preprocessing", "Sampling, data quality check, and standardization")
    
    # 3 Simple Cards
    card_w = 560
    
    # Card 1: Sampling
    c1 = pymupdf.Rect(60, 140, 60 + card_w, 1000)
    page.draw_rect(c1, fill=CARD_BG, color=LINE_COLOR, width=1)
    page.insert_text(pymupdf.Point(90, 185), "1. Sampling", fontname="hebo", fontsize=22, color=HEADER_COLOR)
    
    s_txt = (
        "- Seed used:\n"
        "  set.seed(107113)\n"
        "  (using matricola 0107113)\n\n"
        "- Sample size:\n"
        "  90% of 167 = 150 countries\n"
        "  sampled without replacement\n\n"
        "- First rows (head):\n"
        "  Belgium, Mozambique,\n"
        "  Guatemala, Angola, Iraq\n\n"
        "- Last rows (tail):\n"
        "  Kyrgyz Republic, Norway,\n"
        "  Mauritius, Yemen,\n"
        "  Slovak Republic, Guinea-Bissau\n\n"
        "- Dimensions:\n"
        "  150 rows, 10 columns"
    )
    page.insert_textbox(pymupdf.Rect(90, 215, 590, 950), s_txt, fontname="helv", fontsize=16, color=TEXT_COLOR)
    
    # Card 2: Cleaning
    c2 = pymupdf.Rect(680, 140, 680 + card_w, 1000)
    page.draw_rect(c2, fill=CARD_BG, color=LINE_COLOR, width=1)
    page.insert_text(pymupdf.Point(710, 185), "2. Data Cleaning", fontname="hebo", fontsize=22, color=HEADER_COLOR)
    
    c_txt = (
        "- Missing values:\n"
        "  * colSums(is.na(sample_df))\n"
        "  * Total missing: 0\n\n"
        "- Duplicate check:\n"
        "  * sum(duplicated(sample_df))\n"
        "  * Total duplicates: 0\n\n"
        "- Observations removed:\n"
        "  None. All 150 countries have complete records.\n\n"
        "- Outlier decision:\n"
        "  Extreme observations (e.g. high GDPP or high mortality) were kept because they reflect real socioeconomic conditions."
    )
    page.insert_textbox(pymupdf.Rect(710, 215, 1210, 620), c_txt, fontname="helv", fontsize=16, color=TEXT_COLOR)
    
    # Table of summary stats
    t_box = pymupdf.Rect(710, 640, 1210, 960)
    page.draw_rect(t_box, fill=(1, 1, 1), color=LINE_COLOR, width=1)
    page.insert_text(pymupdf.Point(730, 675), "Summary of Selected Variables (N = 150)", fontname="hebo", fontsize=15, color=HEADER_COLOR)
    
    headers = ["Variable", "Min", "Median", "Mean", "Max"]
    col_x = [730, 845, 930, 1015, 1115]
    for i, h in enumerate(headers):
        page.insert_text(pymupdf.Point(col_x[i], 710), h, fontname="hebo", fontsize=13, color=ACCENT_BLUE)
    
    page.draw_line(pymupdf.Point(730, 720), pymupdf.Point(1190, 720), color=LINE_COLOR, width=1)
    
    rows = [
        ("gdpp ($)", "231", "4,850", "12,862", "87,800"),
        ("child_mort", "2.60", "19.50", "38.33", "208.00"),
        ("life_expec", "32.10", "73.25", "70.65", "82.80"),
        ("total_fer", "1.15", "2.44", "2.97", "7.49")
    ]
    y_r = 750
    for r in rows:
        for i, val in enumerate(r):
            page.insert_text(pymupdf.Point(col_x[i], y_r), val, fontname="helv", fontsize=13, color=TEXT_COLOR)
        y_r += 35
        
    page.insert_text(pymupdf.Point(730, 930), "Large scale difference between gdpp and total_fer.", fontname="helv", fontsize=12, color=MUTED_COLOR)
    
    # Card 3: Standardization
    c3 = pymupdf.Rect(1300, 140, 1300 + card_w, 1000)
    page.draw_rect(c3, fill=CARD_BG, color=LINE_COLOR, width=1)
    page.insert_text(pymupdf.Point(1330, 185), "3. Standardization", fontname="hebo", fontsize=22, color=HEADER_COLOR)
    
    std_txt = (
        "- Why standardizing is necessary:\n"
        "  Clustering uses Euclidean distance:\n"
        "  d(x, y) = sqrt( sum( (x_i - y_i)^2 ) )\n\n"
        "  gdpp is measured in thousands (range $231 - $87,800), while total_fer is between 1 and 7.5.\n\n"
        "  Without scaling, gdpp would dominate the distances and other variables would have almost no influence.\n\n"
        "- Method:\n"
        "  scale() in R (Z-score standardization: subtracts mean and divides by standard deviation).\n\n"
        "- Verification:\n"
        "  * Means = 0 (colMeans = 0.000)\n"
        "  * Standard deviations = 1 (sd = 1.000)"
    )
    page.insert_textbox(pymupdf.Rect(1330, 215, 1830, 950), std_txt, fontname="helv", fontsize=16, color=TEXT_COLOR)


# ==============================================================================
# SLIDE 3: EXPLORATORY DATA ANALYSIS (EDA)
# ==============================================================================
def create_slide_3(doc):
    page = doc.new_page(width=WIDTH, height=HEIGHT)
    draw_header_footer(page, 3, "Exploratory Data Analysis (EDA)", "Distributions and relationships between variables")
    
    # Left Side: EDA Image
    c_img = pymupdf.Rect(60, 140, 1060, 1000)
    page.draw_rect(c_img, fill=CARD_BG, color=LINE_COLOR, width=1)
    if os.path.exists("eda_visualizations.png"):
        page.insert_image(pymupdf.Rect(75, 155, 1045, 985), filename="eda_visualizations.png", keep_proportion=True)
    
    # Right Side: Comments and Answers
    c_right = pymupdf.Rect(1100, 140, 1860, 1000)
    page.draw_rect(c_right, fill=CARD_BG, color=LINE_COLOR, width=1)
    page.insert_text(pymupdf.Point(1130, 185), "Key Findings and Answers", fontname="hebo", fontsize=22, color=HEADER_COLOR)
    
    # Box 1: GDPP Distribution
    b1 = pymupdf.Rect(1130, 215, 1830, 375)
    page.draw_rect(b1, fill=(1, 1, 1), color=LINE_COLOR, width=1)
    page.insert_text(pymupdf.Point(1150, 245), "GDP per Capita Distribution (gdpp)", fontname="hebo", fontsize=17, color=ACCENT_BLUE)
    t1 = (
        "- The distribution is strongly right-skewed.\n"
        "- Most countries have GDPP under $15,000 (median = $4,850).\n"
        "- A small number of wealthy countries extend the right tail up to $87,800."
    )
    page.insert_textbox(pymupdf.Rect(1150, 260, 1810, 365), t1, fontname="helv", fontsize=15, color=TEXT_COLOR)
    
    # Box 2: GDPP vs Life Expectancy
    b2 = pymupdf.Rect(1130, 395, 1830, 575)
    page.draw_rect(b2, fill=(1, 1, 1), color=LINE_COLOR, width=1)
    page.insert_text(pymupdf.Point(1150, 425), "Q: Do richer countries have higher life expectancy?", fontname="hebo", fontsize=17, color=ACCENT_GREEN)
    t2 = (
        "- Yes, there is a strong positive correlation (r = 0.62).\n"
        "- The relationship is non-linear:\n"
        "  * At low GDPP levels, small increases in wealth bring huge life expectancy gains.\n"
        "  * Above $20,000 GDPP, the curve flattens out around 80 years (diminishing returns)."
    )
    page.insert_textbox(pymupdf.Rect(1150, 440, 1810, 565), t2, fontname="helv", fontsize=15, color=TEXT_COLOR)
    
    # Box 3: Child Mortality
    b3 = pymupdf.Rect(1130, 595, 1830, 775)
    page.draw_rect(b3, fill=(1, 1, 1), color=LINE_COLOR, width=1)
    page.insert_text(pymupdf.Point(1150, 625), "Child Mortality Distribution (child_mort)", fontname="hebo", fontsize=17, color=ACCENT_RED)
    t3 = (
        "- Right-skewed distribution (median = 19.5 deaths per 1,000 births).\n"
        "- Several extreme outliers with mortality rates above 100-200 per 1,000\n"
        "  (e.g., Angola, Mozambique, Haiti), showing severe healthcare disparities."
    )
    page.insert_textbox(pymupdf.Rect(1150, 640, 1810, 765), t3, fontname="helv", fontsize=15, color=TEXT_COLOR)
    
    # Box 4: Strongest Correlation
    b4 = pymupdf.Rect(1130, 795, 1830, 975)
    page.draw_rect(b4, fill=(1, 1, 1), color=LINE_COLOR, width=1)
    page.insert_text(pymupdf.Point(1150, 825), "Q: Which two variables have the strongest correlation?", fontname="hebo", fontsize=17, color=HEADER_COLOR)
    t4 = (
        "- child_mort and life_expec have the strongest correlation in absolute value\n"
        "  (r = -0.89), followed by child_mort and total_fer (r = 0.85).\n"
        "- High child mortality directly drags down overall life expectancy."
    )
    page.insert_textbox(pymupdf.Rect(1150, 840, 1810, 965), t4, fontname="helv", fontsize=15, color=TEXT_COLOR)


# ==============================================================================
# SLIDE 4: CLUSTERING RESULTS
# ==============================================================================
def create_slide_4(doc):
    page = doc.new_page(width=WIDTH, height=HEIGHT)
    draw_header_footer(page, 4, "Clustering Results (K-means and Hierarchical)", "Determining k and comparing both clustering methods")
    
    # Left Column: Visual Plots
    c_plots = pymupdf.Rect(60, 140, 1060, 1000)
    page.draw_rect(c_plots, fill=CARD_BG, color=LINE_COLOR, width=1)
    
    # Top row: Elbow and PCA
    if os.path.exists("fig_elbow.png"):
        page.insert_image(pymupdf.Rect(75, 155, 545, 545), filename="fig_elbow.png", keep_proportion=True)
    if os.path.exists("fig_pca_clusters.png"):
        page.insert_image(pymupdf.Rect(570, 155, 1045, 545), filename="fig_pca_clusters.png", keep_proportion=True)
    # Bottom row: Dendrogram
    if os.path.exists("hierarchical_visualizations.png"):
        page.insert_image(pymupdf.Rect(75, 560, 1045, 985), filename="hierarchical_visualizations.png", keep_proportion=True)
    
    # Right Column: Analysis
    c_right = pymupdf.Rect(1100, 140, 1860, 1000)
    page.draw_rect(c_right, fill=CARD_BG, color=LINE_COLOR, width=1)
    page.insert_text(pymupdf.Point(1130, 185), "Clustering Analysis", fontname="hebo", fontsize=22, color=HEADER_COLOR)
    
    # Box 1: Why k = 3
    b1 = pymupdf.Rect(1130, 215, 1830, 420)
    page.draw_rect(b1, fill=(1, 1, 1), color=LINE_COLOR, width=1)
    page.insert_text(pymupdf.Point(1150, 245), "Q: What number of clusters did you select, and why?", fontname="hebo", fontsize=17, color=ACCENT_BLUE)
    t1 = (
        "- Selected k = 3 clusters using the Elbow Method.\n"
        "- Total WCSS drops sharply up to k = 3, then flattens:\n"
        "  k=1: 596.0  ->  k=2: 255.9 (-57%)  ->  k=3: 141.3 (-45%)  ->  k=4: 108.7 (-23%)\n"
        "- 3 clusters make intuitive economic sense: underdeveloped, developing, and developed."
    )
    page.insert_textbox(pymupdf.Rect(1150, 260, 1810, 410), t1, fontname="helv", fontsize=15, color=TEXT_COLOR)
    
    # Box 2: Dendrogram support
    b2 = pymupdf.Rect(1130, 440, 1830, 620)
    page.draw_rect(b2, fill=(1, 1, 1), color=LINE_COLOR, width=1)
    page.insert_text(pymupdf.Point(1150, 470), "Q: Does the dendrogram support the Elbow choice?", fontname="hebo", fontsize=17, color=ACCENT_GREEN)
    t2 = (
        "- Yes. The dendrogram (Ward.D2 method) clearly separates into 3 main branches\n"
        "  at high fusion heights (> 15).\n"
        "- Cutting the tree at k = 3 produces three well-defined groups."
    )
    page.insert_textbox(pymupdf.Rect(1150, 485, 1810, 610), t2, fontname="helv", fontsize=15, color=TEXT_COLOR)
    
    # Box 3: Comparison
    b3 = pymupdf.Rect(1130, 640, 1830, 975)
    page.draw_rect(b3, fill=(1, 1, 1), color=LINE_COLOR, width=1)
    page.insert_text(pymupdf.Point(1150, 670), "Q: Do Hierarchical and K-means produce similar groupings?", fontname="hebo", fontsize=17, color=HEADER_COLOR)
    t3 = (
        "- Yes! Both methods produce almost identical results with 98.7% agreement\n"
        "  (148 out of 150 countries placed in matching clusters)."
    )
    page.insert_textbox(pymupdf.Rect(1150, 685, 1810, 755), t3, fontname="helv", fontsize=15, color=TEXT_COLOR)
    
    # Contingency table
    t_y = 760
    page.draw_rect(pymupdf.Rect(1150, t_y, 1810, t_y + 115), fill=CARD_BG, color=LINE_COLOR, width=1)
    page.insert_text(pymupdf.Point(1165, t_y + 25), "K-Means \\ Hierarchical", fontname="hebo", fontsize=13, color=HEADER_COLOR)
    page.insert_text(pymupdf.Point(1450, t_y + 25), "H-1 (Developed)", fontname="hebo", fontsize=13, color=ACCENT_GREEN)
    page.insert_text(pymupdf.Point(1580, t_y + 25), "H-2 (Underdev.)", fontname="hebo", fontsize=13, color=ACCENT_RED)
    page.insert_text(pymupdf.Point(1710, t_y + 25), "H-3 (Developing)", fontname="hebo", fontsize=13, color=ACCENT_ORANGE)
    
    rows_c = [
        ("KM-1: Developed (32)", "31", "0", "1"),
        ("KM-2: Underdeveloped (42)", "0", "42 (100%)", "0"),
        ("KM-3: Developing (76)", "0", "1", "75 (98.7%)")
    ]
    ry = t_y + 50
    for r in rows_c:
        page.insert_text(pymupdf.Point(1165, ry), r[0], fontname="helv", fontsize=12.5, color=TEXT_COLOR)
        page.insert_text(pymupdf.Point(1450, ry), r[1], fontname="helv", fontsize=12.5, color=TEXT_COLOR)
        page.insert_text(pymupdf.Point(1580, ry), r[2], fontname="helv", fontsize=12.5, color=TEXT_COLOR)
        page.insert_text(pymupdf.Point(1710, ry), r[3], fontname="helv", fontsize=12.5, color=TEXT_COLOR)
        ry += 22
        
    page.insert_text(pymupdf.Point(1150, 920), "High agreement confirms the clusters are very robust across algorithms.", fontname="helv", fontsize=13, color=MUTED_COLOR)


# ==============================================================================
# SLIDE 5: INTERPRETATION & CONCLUSION
# ==============================================================================
def create_slide_5(doc):
    page = doc.new_page(width=WIDTH, height=HEIGHT)
    draw_header_footer(page, 5, "Interpretation and Conclusions", "Cluster characteristics, descriptive names, and summary")
    
    # 3 Cluster Cards
    card_w = 560
    
    # Cluster 1: Developed
    c1 = pymupdf.Rect(60, 140, 60 + card_w, 680)
    page.draw_rect(c1, fill=(1, 1, 1), color=ACCENT_GREEN, width=2)
    page.insert_text(pymupdf.Point(90, 185), "Cluster 1: Developed", fontname="hebo", fontsize=22, color=ACCENT_GREEN)
    page.insert_text(pymupdf.Point(90, 215), "High income & advanced health (N = 32)", fontname="helv", fontsize=14, color=MUTED_COLOR)
    
    m1 = (
        "- Mean characteristics:\n"
        "  * GDP per capita: $42,150\n"
        "  * Child mortality: 5.2 / 1,000\n"
        "  * Life expectancy: 80.2 years\n"
        "  * Fertility rate: 1.77\n\n"
        "- Typical countries:\n"
        "  Norway, Belgium, Germany, Japan, Australia.\n\n"
        "- Profile:\n"
        "  High standard of living, excellent healthcare, low mortality, and sub-replacement fertility."
    )
    page.insert_textbox(pymupdf.Rect(90, 235, 590, 660), m1, fontname="helv", fontsize=15.5, color=TEXT_COLOR)
    
    # Cluster 2: Underdeveloped
    c2 = pymupdf.Rect(680, 140, 680 + card_w, 680)
    page.draw_rect(c2, fill=(1, 1, 1), color=ACCENT_RED, width=2)
    page.insert_text(pymupdf.Point(710, 185), "Cluster 2: Underdeveloped", fontname="hebo", fontsize=22, color=ACCENT_RED)
    page.insert_text(pymupdf.Point(710, 215), "Low income & high vulnerability (N = 42)", fontname="helv", fontsize=14, color=MUTED_COLOR)
    
    m2 = (
        "- Mean characteristics:\n"
        "  * GDP per capita: $1,774\n"
        "  * Child mortality: 94.9 / 1,000\n"
        "  * Life expectancy: 59.1 years\n"
        "  * Fertility rate: 5.03\n\n"
        "- Typical countries:\n"
        "  Angola, Mozambique, Guinea-Bissau, Yemen, Haiti.\n\n"
        "- Profile:\n"
        "  Low income, severe child mortality, truncated life expectancy, and high fertility. Primary focus for humanitarian aid."
    )
    page.insert_textbox(pymupdf.Rect(710, 235, 1210, 660), m2, fontname="helv", fontsize=15.5, color=TEXT_COLOR)
    
    # Cluster 3: Developing
    c3 = pymupdf.Rect(1300, 140, 1300 + card_w, 680)
    page.draw_rect(c3, fill=(1, 1, 1), color=ACCENT_ORANGE, width=2)
    page.insert_text(pymupdf.Point(1330, 185), "Cluster 3: Developing", fontname="hebo", fontsize=22, color=ACCENT_ORANGE)
    page.insert_text(pymupdf.Point(1330, 215), "Middle income & transition (N = 76)", fontname="helv", fontsize=14, color=MUTED_COLOR)
    
    m3 = (
        "- Mean characteristics:\n"
        "  * GDP per capita: $6,657\n"
        "  * Child mortality: 21.0 / 1,000\n"
        "  * Life expectancy: 73.0 years\n"
        "  * Fertility rate: 2.34\n\n"
        "- Typical countries:\n"
        "  Guatemala, Mauritius, Kyrgyz Republic, Iraq.\n\n"
        "- Profile:\n"
        "  Moderate income, decent life expectancy, and declining mortality. Transitioning towards higher development."
    )
    page.insert_textbox(pymupdf.Rect(1330, 235, 1830, 660), m3, fontname="helv", fontsize=15.5, color=TEXT_COLOR)
    
    # Bottom Card: Conclusions
    c_bot = pymupdf.Rect(60, 710, 1860, 1000)
    page.draw_rect(c_bot, fill=CARD_BG, color=LINE_COLOR, width=1)
    page.insert_text(pymupdf.Point(90, 755), "Conclusions", fontname="hebo", fontsize=22, color=HEADER_COLOR)
    
    concl_text = (
        "1. Robust grouping: Both K-means and Hierarchical clustering strongly agree (98.7% match),\n"
        "   proving that the division into 3 socioeconomic groups is natural and stable.\n\n"
        "2. Key driver: Child mortality and life expectancy show the strongest connection (r = -0.89),\n"
        "   making healthcare the main dividing line between developed and underdeveloped nations.\n\n"
        "3. Policy implication: Cluster 2 countries need urgent international help with basic healthcare, clean water,\n"
        "   and child survival to improve life expectancy and economic growth."
    )
    page.insert_textbox(pymupdf.Rect(90, 780, 1830, 970), concl_text, fontname="helv", fontsize=16, color=TEXT_COLOR)


def build_presentation(pdf_filename):
    doc = pymupdf.open()
    create_slide_1(doc)
    create_slide_2(doc)
    create_slide_3(doc)
    create_slide_4(doc)
    create_slide_5(doc)
    doc.save(pdf_filename)
    print(f"Successfully generated {pdf_filename} with {len(doc)} slides.")


if __name__ == "__main__":
    out_name = "0107113_zhorabayev_presentation.pdf"
    build_presentation(out_name)
    build_presentation("matricola_surname_presentation.pdf")
