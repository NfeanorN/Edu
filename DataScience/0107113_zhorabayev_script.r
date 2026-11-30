# Midterm Assignment
# Student: Nurzhan Zhorabayev
# Matricola: 0107113

matricola <- 107113
surname   <- "Zhorabayev"

set.seed(matricola)

# -------------------------------------------------------------
# Exercise 1 — Data loading and exploration
# -------------------------------------------------------------

# Ensure working directory is set to script location if needed
if (!file.exists("Country-data.csv") && exists("rstudioapi") && rstudioapi::isAvailable()) {
  try(setwd(dirname(rstudioapi::getActiveDocumentContext()$path)), silent = TRUE)
}

df <- read.csv("Country-data.csv")

n_sample <- round(0.9 * nrow(df))
sample_idx <- sample(1:nrow(df), size = n_sample, replace = FALSE)
sample_df <- df[sample_idx, ]

head(sample_df, 5)
tail(sample_df, 6)

dim(sample_df)
names(sample_df)

str(sample_df)
summary(sample_df)

# -------------------------------------------------------------
# Exercise 2 — Data cleaning and preprocessing
# -------------------------------------------------------------

colSums(is.na(sample_df))
sum(is.na(sample_df))

sum(duplicated(sample_df))

vars <- c("gdpp", "child_mort", "life_expec", "total_fer")
data_num <- sample_df[, vars]

data_scaled <- scale(data_num)

round(colMeans(data_scaled), 4)
round(apply(data_scaled, 2, sd), 4)


# -------------------------------------------------------------
# Exercise 3 — Exploratory Data Analysis
# -------------------------------------------------------------

cor_mat <- cor(data_num)
round(cor_mat, 3)


png("eda_visualizations.png", width = 1100, height = 850, res = 120)
par(mfrow = c(2, 2), mar = c(4.5, 4.5, 2.5, 1.5))

hist(data_num$gdpp, breaks = 18, col = "skyblue", border = "white",
     main = "Histogram of GDP per Capita", xlab = "GDP per capita (gdpp)")
abline(v = mean(data_num$gdpp), col = "red", lwd = 2)
abline(v = median(data_num$gdpp), col = "darkgreen", lwd = 2, lty = 2)
legend("topright", legend = c("Mean", "Median"), col = c("red", "darkgreen"),
       lwd = 2, lty = c(1, 2), bty = "n")

plot(data_num$gdpp, data_num$life_expec, pch = 19, col = adjustcolor("darkblue", 0.6),
     main = "GDPP vs Life Expectancy", xlab = "gdpp", ylab = "life_expec")
fit <- lm(life_expec ~ log(gdpp), data = data_num)
curve(coef(fit)[1] + coef(fit)[2] * log(x), add = TRUE, col = "red", lwd = 2)

boxplot(data_num$child_mort, horizontal = TRUE, col = "salmon", border = "darkred",
        main = "Boxplot of Child Mortality", xlab = "child_mort")

cors <- cor_mat["life_expec", c("gdpp", "child_mort", "total_fer")]
barplot(cors, ylim = c(-1, 1), col = ifelse(cors > 0, "lightgreen", "coral"),
        main = "Correlations with Life Expectancy", ylab = "Correlation")
abline(h = 0)
dev.off()

png("fig_hist_gdpp.png", width = 550, height = 400, res = 110)
par(mar = c(4, 4, 2, 1))
hist(data_num$gdpp, breaks = 18, col = "skyblue", border = "white",
     main = "GDP per Capita Distribution", xlab = "gdpp")
dev.off()

png("fig_scatter_life_gdpp.png", width = 550, height = 400, res = 110)
par(mar = c(4, 4, 2, 1))
plot(data_num$gdpp, data_num$life_expec, pch = 19, col = adjustcolor("darkblue", 0.6),
     main = "GDPP vs Life Expectancy", xlab = "gdpp", ylab = "life_expec")
curve(coef(fit)[1] + coef(fit)[2] * log(x), add = TRUE, col = "red", lwd = 2)
dev.off()


# -------------------------------------------------------------
# Exercise 4 — K-means Clustering
# -------------------------------------------------------------

wcss <- numeric(10)
for (k in 1:10) {
  set.seed(matricola)
  km_temp <- kmeans(data_scaled, centers = k, nstart = 10)
  wcss[k] <- km_temp$tot.withinss
}
wcss

png("fig_elbow.png", width = 550, height = 420, res = 110)
par(mar = c(4, 4, 2, 1))
plot(1:10, wcss, type = "b", pch = 19, col = "blue", lwd = 2,
     main = "Elbow Method", xlab = "Number of clusters (k)", ylab = "Total WCSS")
points(3, wcss[3], pch = 19, col = "red", cex = 1.5)
dev.off()

set.seed(matricola)
km_res <- kmeans(data_scaled, centers = 3, nstart = 10)
table(km_res$cluster)

km_means <- aggregate(data_num, by = list(Cluster = km_res$cluster), mean)
round(km_means, 2)

pca <- prcomp(data_scaled)
var_pct <- round(100 * pca$sdev^2 / sum(pca$sdev^2), 1)

png("fig_pca_clusters.png", width = 550, height = 420, res = 110)
par(mar = c(4, 4, 2, 1))
palette(c("forestgreen", "firebrick", "orange"))
plot(pca$x[, 1], pca$x[, 2], col = km_res$cluster, pch = 19,
     main = "K-means Clusters (PCA)",
     xlab = paste0("PC1 (", var_pct[1], "%)"),
     ylab = paste0("PC2 (", var_pct[2], "%)"))
legend("topright", legend = c("Developed", "Underdeveloped", "Developing"),
       col = 1:3, pch = 19, bty = "n")
dev.off()

png("kmeans_visualizations.png", width = 1000, height = 480, res = 110)
par(mfrow = c(1, 2), mar = c(4, 4, 2, 1))
plot(1:10, wcss, type = "b", pch = 19, col = "blue", lwd = 2,
     main = "Elbow Method", xlab = "k", ylab = "WCSS")
points(3, wcss[3], pch = 19, col = "red", cex = 1.5)
plot(pca$x[, 1], pca$x[, 2], col = km_res$cluster, pch = 19,
     main = "K-means Clusters (PCA)",
     xlab = paste0("PC1 (", var_pct[1], "%)"),
     ylab = paste0("PC2 (", var_pct[2], "%)"))
dev.off()


# -------------------------------------------------------------
# Exercise 5 — Hierarchical Clustering and Comparison
# -------------------------------------------------------------

d <- dist(data_scaled, method = "euclidean")
hc <- hclust(d, method = "ward.D2")

png("hierarchical_visualizations.png", width = 950, height = 550, res = 110)
par(mar = c(2, 4, 3, 1))
plot(hc, labels = FALSE, hang = -1,
     main = "Dendrogram (Ward.D2)", ylab = "Height", xlab = "")
rect.hclust(hc, k = 3, border = c("forestgreen", "firebrick", "orange"))
legend("topright", legend = c("Developed", "Underdeveloped", "Developing"),
       col = c("forestgreen", "firebrick", "orange"), lty = 1, lwd = 2, bty = "n")
dev.off()

hc_res <- cutree(hc, k = 3)
table(hc_res)

comp_table <- table(KMeans = km_res$cluster, Hierarchical = hc_res)
comp_table

sum(apply(comp_table, 1, max)) / nrow(sample_df)

hc_means <- aggregate(data_num, by = list(Cluster = hc_res), mean)
round(hc_means, 2)

